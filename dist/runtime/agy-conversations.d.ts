/**
 * 官方 `agy conversations list / clean / compact` 磁盘治理（agy 1.5.19+）。
 */
import type { CliRun } from './cli-runner.js';
/** 单次 `agy conversations clean --yes <ids...>` 最大 ID 数量，确保 Windows 32 KB 命令行长度安全余量。 */
export declare const CLEAN_CONVERSATION_IDS_CHUNK_SIZE = 50;
export interface ConversationsStorageSummary {
    count: number;
    totalSize: string;
    backupsSize?: string;
}
export declare function parseAgyConversationsList(stdout: string): ConversationsStorageSummary;
export declare function fetchAgyConversationsSummary(run: CliRun, cliPath: string, homeDir?: string, signal?: AbortSignal): Promise<ConversationsStorageSummary>;
export declare function cleanAgyConversationIds(run: CliRun, cliPath: string, ids: readonly string[], homeDir?: string, signal?: AbortSignal, chunkSize?: number): Promise<boolean>;
export interface EphemeralConversationCleaner {
    /** 将待清理的一次性会话 ID 加入对应 homeDir 的防抖合批队列。 */
    enqueue(sessionId: string, homeDir?: string): void;
    /** 立即触发已入队批次并等待当前已排队的清理执行完毕。 */
    flush(): Promise<void>;
    /** 取消所有未触发的防抖定时器、中止在途子进程并停止接受新任务。 */
    dispose(): void;
}
/**
 * 按 `homeDir` 防抖合批、按 <=50 分块并串行执行 `agy conversations clean --yes <ids...>`：
 * 避免多个一次性辅助会话（标题 / 压缩等）并发结束时同时拉起多个 `agy` 子进程并争抢 SQLite 会话库；
 * `dispose()` 会通过共享 `AbortController` 干净中止在途清理子进程。
 */
export declare function createEphemeralConversationCleaner(options: {
    run: CliRun;
    resolveCliPath: () => string | undefined;
    debounceMs?: number;
    chunkSize?: number;
}): EphemeralConversationCleaner;
export type ConversationsMaintenanceAction = 'compact' | 'clean-old';
export declare function maintainAgyConversations(run: CliRun, cliPath: string, action: ConversationsMaintenanceAction, homeDir?: string, signal?: AbortSignal): Promise<{
    summary: ConversationsStorageSummary;
    detail: string;
}>;
