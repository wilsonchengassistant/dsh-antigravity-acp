/**
 * 官方 `agy conversations list / clean / compact` 磁盘治理（agy 1.5.19+）。
 */
import { AGY_CLI_TIMEOUT_MS, AgyCliError } from './cli-runner.js';
import { redactSensitiveText } from './redact.js';
const CONVERSATION_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{3,127}$/;
const CONVERSATIONS_SUMMARY_RE = /Saved conversations:\s*(\d+)\s*\(total\s+([^)]+)\)/i;
const CONVERSATIONS_BACKUPS_RE = /backups?[^0-9]*([0-9]+(?:\.[0-9]+)?\s*(?:[KMGT]?B))/i;
/** 单次 `agy conversations clean --yes <ids...>` 最大 ID 数量，确保 Windows 32 KB 命令行长度安全余量。 */
export const CLEAN_CONVERSATION_IDS_CHUNK_SIZE = 50;
export function parseAgyConversationsList(stdout) {
    if (/No saved conversations found/i.test(stdout)) {
        return { count: 0, totalSize: '0 B' };
    }
    const match = CONVERSATIONS_SUMMARY_RE.exec(stdout);
    if (!match) {
        throw new AgyCliError('cli-bad-output', 'agy conversations list 输出无法解析');
    }
    const count = Number.parseInt(match[1] ?? '0', 10);
    const totalSize = (match[2] ?? '0 B').trim();
    const backupsMatch = CONVERSATIONS_BACKUPS_RE.exec(stdout);
    const backupsSize = backupsMatch?.[1]?.trim();
    return {
        count: Number.isSafeInteger(count) && count >= 0 ? count : 0,
        totalSize,
        ...(backupsSize ? { backupsSize } : {}),
    };
}
export async function fetchAgyConversationsSummary(run, cliPath, homeDir, signal) {
    const result = await run({
        argv: [cliPath, 'conversations', 'list', '--limit', '1'],
        timeoutMs: AGY_CLI_TIMEOUT_MS,
        ...(homeDir ? { homeDir } : {}),
        ...(signal ? { signal } : {}),
    });
    if (result.exitCode !== 0) {
        const detail = redactSensitiveText(result.stderr.trim() || result.stdout.trim()).slice(-300);
        throw new AgyCliError('cli-failed', `agy conversations list 失败（退出码 ${result.exitCode}）${detail ? `：${detail}` : ''}`);
    }
    return parseAgyConversationsList(result.stdout);
}
export async function cleanAgyConversationIds(run, cliPath, ids, homeDir, signal, chunkSize = CLEAN_CONVERSATION_IDS_CHUNK_SIZE) {
    const seen = new Set();
    const safeIds = [];
    for (const raw of ids) {
        const id = raw.trim();
        if (!CONVERSATION_ID_RE.test(id) || seen.has(id))
            continue;
        seen.add(id);
        safeIds.push(id);
    }
    if (safeIds.length === 0)
        return false;
    const limit = Math.max(1, Math.min(CLEAN_CONVERSATION_IDS_CHUNK_SIZE, Math.trunc(chunkSize)));
    let allSucceeded = true;
    for (let offset = 0; offset < safeIds.length; offset += limit) {
        if (signal?.aborted)
            return false;
        const chunk = safeIds.slice(offset, offset + limit);
        const result = await run({
            argv: [cliPath, 'conversations', 'clean', '--yes', ...chunk],
            timeoutMs: AGY_CLI_TIMEOUT_MS,
            ...(homeDir ? { homeDir } : {}),
            ...(signal ? { signal } : {}),
        });
        if (result.exitCode !== 0)
            allSucceeded = false;
    }
    return allSucceeded;
}
/**
 * 按 `homeDir` 防抖合批、按 <=50 分块并串行执行 `agy conversations clean --yes <ids...>`：
 * 避免多个一次性辅助会话（标题 / 压缩等）并发结束时同时拉起多个 `agy` 子进程并争抢 SQLite 会话库；
 * `dispose()` 会通过共享 `AbortController` 干净中止在途清理子进程。
 */
export function createEphemeralConversationCleaner(options) {
    const debounceMs = Math.max(0, options.debounceMs ?? 1_500);
    const chunkSize = options.chunkSize ?? CLEAN_CONVERSATION_IDS_CHUNK_SIZE;
    const disposeController = new AbortController();
    const buckets = new Map();
    let disposed = false;
    const drainBucket = (key, bucket) => {
        if (bucket.timer !== undefined) {
            clearTimeout(bucket.timer);
            bucket.timer = undefined;
        }
        if (disposed || bucket.ids.size === 0)
            return;
        const batch = [...bucket.ids];
        bucket.ids.clear();
        const next = bucket.chain
            .then(async () => {
            if (disposed || disposeController.signal.aborted)
                return;
            const cliPath = options.resolveCliPath();
            if (!cliPath)
                return;
            await cleanAgyConversationIds(options.run, cliPath, batch, bucket.homeDir, disposeController.signal, chunkSize).catch(() => undefined);
        })
            .finally(() => {
            if (bucket.chain === next && bucket.ids.size === 0 && bucket.timer === undefined) {
                buckets.delete(key);
            }
        });
        bucket.chain = next;
    };
    return {
        enqueue(sessionId, homeDir) {
            if (disposed)
                return;
            const trimmed = sessionId.trim();
            if (!CONVERSATION_ID_RE.test(trimmed))
                return;
            const key = homeDir ?? '';
            let bucket = buckets.get(key);
            if (!bucket) {
                bucket = { homeDir, ids: new Set(), chain: Promise.resolve() };
                buckets.set(key, bucket);
            }
            bucket.ids.add(trimmed);
            if (bucket.timer === undefined) {
                bucket.timer = setTimeout(() => {
                    bucket.timer = undefined;
                    drainBucket(key, bucket);
                }, debounceMs);
                bucket.timer.unref?.();
            }
        },
        async flush() {
            for (const [key, bucket] of [...buckets]) {
                drainBucket(key, bucket);
            }
            await Promise.allSettled([...buckets.values()].map((bucket) => bucket.chain));
        },
        dispose() {
            if (disposed)
                return;
            disposed = true;
            disposeController.abort();
            for (const bucket of buckets.values()) {
                if (bucket.timer !== undefined) {
                    clearTimeout(bucket.timer);
                    bucket.timer = undefined;
                }
                bucket.ids.clear();
            }
            buckets.clear();
        },
    };
}
export async function maintainAgyConversations(run, cliPath, action, homeDir, signal) {
    const timeoutMs = 120_000;
    if (action === 'compact') {
        const compacted = await run({
            argv: [cliPath, 'conversations', 'compact', '--yes'],
            timeoutMs,
            ...(homeDir ? { homeDir } : {}),
            ...(signal ? { signal } : {}),
        });
        if (compacted.exitCode !== 0) {
            const detail = redactSensitiveText(compacted.stderr.trim() || compacted.stdout.trim()).slice(-300);
            throw new AgyCliError('cli-failed', `压缩会话失败（退出码 ${compacted.exitCode}）${detail ? `：${detail}` : ''}`);
        }
        // 压缩完成后顺手清理预压缩备份以实际释放磁盘空间（若无备份也会安全退出 0）。
        await run({
            argv: [cliPath, 'conversations', 'compact', '--delete-backups', '--yes'],
            timeoutMs,
            ...(homeDir ? { homeDir } : {}),
            ...(signal ? { signal } : {}),
        }).catch(() => undefined);
        const summary = await fetchAgyConversationsSummary(run, cliPath, homeDir, signal);
        const firstLine = compacted.stdout.trim().split('\n')[0]?.trim() || '已完成闲置会话压缩';
        return { summary, detail: redactSensitiveText(firstLine).slice(0, 200) };
    }
    const cleaned = await run({
        argv: [cliPath, 'conversations', 'clean', '--older-than', '30d', '--keep-recent', '50', '--yes'],
        timeoutMs,
        ...(homeDir ? { homeDir } : {}),
        ...(signal ? { signal } : {}),
    });
    if (cleaned.exitCode !== 0) {
        const detail = redactSensitiveText(cleaned.stderr.trim() || cleaned.stdout.trim()).slice(-300);
        throw new AgyCliError('cli-failed', `清理旧会话失败（退出码 ${cleaned.exitCode}）${detail ? `：${detail}` : ''}`);
    }
    const summary = await fetchAgyConversationsSummary(run, cliPath, homeDir, signal);
    const firstLine = cleaned.stdout.trim().split('\n')[0]?.trim() || '已完成旧会话清理';
    return { summary, detail: redactSensitiveText(firstLine).slice(0, 200) };
}
//# sourceMappingURL=agy-conversations.js.map