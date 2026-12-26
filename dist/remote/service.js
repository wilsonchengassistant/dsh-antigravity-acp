import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { errorMessage } from '../core/guards.js';
import { fetchAgyConversationsSummary, maintainAgyConversations } from '../runtime/agy-cli.js';
import { redactSensitiveText } from '../runtime/redact.js';
import { startConflictRetry } from '../shared/retry.js';
import { ANTIGRAVITY_REMOTE_INVOCATIONS, PACKAGE_NAME, parseAccountIdRequest, parseImportRefreshTokenRequest, parseListModelsRequest, parseMaintainStorageRequest, parseStartLoginRequest, parseSubmitCallbackRequest, REMOTE_SERVICE_NAME, } from '../shared/rpc-contract.js';
import { createStorageDirLock, defaultStorageDirLock, withStorageDirLock, } from '../storage/dir-lock.js';
import { QuotaStore } from './quota-store.js';
export { createStorageDirLock, withStorageDirLock };
function isRegistrar(value) {
    return typeof value === 'object' && value !== null && typeof value.register === 'function';
}
const REGISTER_RETRY_MS = 100;
const REGISTER_RETRY_LIMIT = 300;
const EVENT_QUEUE_MAX_BUFFERED = 64;
export function registerAntigravityRemote(ctx) {
    ctx.inject(['typert'], (scope) => {
        scope.effect(() => {
            const candidate = scope.get('typert');
            if (!isRegistrar(candidate)) {
                ctx.logger?.warn?.('antigravity-acp: typert 服务不可用，remote:antigravity 未注册');
                return () => undefined;
            }
            const registrar = candidate;
            return startConflictRetry({
                intervalMs: REGISTER_RETRY_MS,
                maxAttempts: REGISTER_RETRY_LIMIT,
                unrefTimer: true,
                attempt: () => {
                    const dispose = registrar.register({
                        package: PACKAGE_NAME,
                        face: 'host',
                        schemas: [],
                        model: { services: [], events: [], objects: [] },
                        invocations: [...ANTIGRAVITY_REMOTE_INVOCATIONS],
                    });
                    ctx.logger?.info?.(`antigravity-acp: 已注册 remote:${REMOTE_SERVICE_NAME}（${ANTIGRAVITY_REMOTE_INVOCATIONS.length} 个方法）`);
                    return dispose;
                },
                release: (dispose) => dispose(),
                onFirstConflict: () => {
                    ctx.logger?.info?.('antigravity-acp: remote:antigravity 暂被上一实例占用（HMR 重载中），等待其释放后补注册');
                },
                onExhausted: (error) => {
                    ctx.logger?.warn?.('antigravity-acp: remote:antigravity 注册失败（重试次数已耗尽）', error);
                },
                onFatal: (error) => {
                    ctx.logger?.warn?.('antigravity-acp: remote:antigravity 注册失败', error);
                },
            });
        }, 'antigravity-acp: remote registration');
    });
}
function storageError(message) {
    return { status: 'error', count: 0, totalSize: '0 B', message };
}
export class AntigravityRemoteService extends TypertRemoteService {
    _quotaStore;
    _storageLock;
    _eventListeners = new Set();
    _disposeController = new AbortController();
    _installInflight;
    _lastInstallProgressEvent;
    _options;
    constructor(ctx, options) {
        super(ctx, REMOTE_SERVICE_NAME);
        this._options = options;
        this._storageLock = options.storageLock ?? defaultStorageDirLock;
        this._quotaStore = new QuotaStore({
            accounts: options.accounts,
            resolveCli: options.resolveCli,
            readPlanName: options.readPlanName,
            cacheDir: options.cacheDir,
            log: options.log,
            onQuotaUpdated: (accountId, snapshot) => {
                this.emitEvent({
                    kind: 'quota-updated',
                    accountId,
                    snapshot,
                    timestamp: Date.now(),
                });
            },
        });
        const unsub = options.accounts.subscribe((event) => {
            if (event.kind === 'remove' || event.kind === 'login') {
                this.invalidateQuotaCache(event.accountId);
                this.emitEvent({ kind: 'quota-invalidated', accountId: event.accountId, timestamp: Date.now() });
            }
            this.emitEvent({ kind: 'accounts-changed', accountId: event.accountId, timestamp: Date.now() });
        });
        ctx.effect(() => () => {
            unsub();
            this._quotaStore.dispose();
            this._disposeController.abort();
            this._eventListeners.clear();
        });
    }
    /** 向所有已连接的 `watchEvents` 客户端广播状态变化事件。 */
    emitEvent(event) {
        for (const listener of this._eventListeners) {
            try {
                listener(event);
            }
            catch {
                // 隔离单订阅方异常，不影响其他客户端
            }
        }
    }
    /** 清理指定账号（或全部）额度缓存，防止重登后返回旧快照或已删账号常驻内存。 */
    invalidateQuotaCache(accountId) {
        this._quotaStore.invalidate(accountId);
    }
    /* ── 实时事件流 RPC（Typert mode: 'stream'） ─────────────────────── */
    async *watchEvents(signal) {
        const lifecycleSignal = signal
            ? AbortSignal.any([signal, this._disposeController.signal])
            : this._disposeController.signal;
        if (lifecycleSignal.aborted)
            return;
        const queue = [];
        let wake;
        const push = (event) => {
            if (queue.length >= EVENT_QUEUE_MAX_BUFFERED)
                queue.shift();
            queue.push(event);
            const notify = wake;
            wake = undefined;
            notify?.();
        };
        const onAbort = () => {
            const notify = wake;
            wake = undefined;
            notify?.();
        };
        this._eventListeners.add(push);
        if (this._lastInstallProgressEvent) {
            push(this._lastInstallProgressEvent);
        }
        lifecycleSignal.addEventListener('abort', onAbort, { once: true });
        try {
            while (!lifecycleSignal.aborted) {
                if (queue.length > 0) {
                    const next = queue.shift();
                    if (next)
                        yield next;
                    continue;
                }
                await new Promise((resolve) => {
                    wake = resolve;
                });
            }
        }
        finally {
            lifecycleSignal.removeEventListener('abort', onAbort);
            this._eventListeners.delete(push);
        }
    }
    /* ── 账号管理 RPC ────────────────────────────────────────────────── */
    async listAccounts() {
        await this._options.accounts.refreshSystemReady();
        return this.buildAccountsResult();
    }
    async startAccountLogin(request) {
        const parsed = parseStartLoginRequest(request);
        const outcome = await this._options.accounts.startLogin(parsed);
        this.emitEvent({ kind: 'auth-changed', accountId: outcome.snapshot.auth.accountId, timestamp: Date.now() });
        return { ...outcome.snapshot, cliInstalled: this.hasCli(), message: outcome.message };
    }
    async importAccountRefreshToken(request) {
        const parsed = parseImportRefreshTokenRequest(request);
        const outcome = await this._options.accounts.importRefreshToken(parsed);
        this.emitEvent({ kind: 'auth-changed', accountId: outcome.snapshot.auth.accountId, timestamp: Date.now() });
        return { ...outcome.snapshot, cliInstalled: this.hasCli(), message: outcome.message };
    }
    async submitAccountCallback(request) {
        const parsed = parseSubmitCallbackRequest(request);
        const outcome = this._options.accounts.submitCallback(parsed.callbackUrl);
        this.emitEvent({ kind: 'auth-changed', accountId: outcome.snapshot.auth.accountId, timestamp: Date.now() });
        return { ...outcome.snapshot, cliInstalled: this.hasCli(), message: outcome.message };
    }
    async cancelAccountLogin() {
        const outcome = await this._options.accounts.cancelLogin();
        this.emitEvent({ kind: 'auth-changed', timestamp: Date.now() });
        return { ...outcome.snapshot, cliInstalled: this.hasCli(), message: outcome.message };
    }
    async activateAccount(request) {
        const parsed = parseAccountIdRequest(request);
        const outcome = this._options.accounts.activate(parsed.id);
        return { ...outcome.snapshot, cliInstalled: this.hasCli(), message: outcome.message };
    }
    async removeAccount(request) {
        const parsed = parseAccountIdRequest(request);
        const outcome = await this._options.accounts.remove(parsed.id);
        return { ...outcome.snapshot, cliInstalled: this.hasCli(), message: outcome.message };
    }
    /* ── 模型与 CLI 安装 RPC ─────────────────────────────────────────── */
    async listModels(request) {
        const parsed = parseListModelsRequest(request);
        return this._options.listModels(parsed?.force === true);
    }
    async installCli() {
        if (this._installInflight)
            return this._installInflight;
        const run = this._options.installCli((progress, stage) => {
            const event = {
                kind: 'cli-install-progress',
                message: stage,
                installProgress: progress,
                timestamp: Date.now(),
            };
            this._lastInstallProgressEvent = event;
            this.emitEvent(event);
        });
        this._installInflight = run;
        let installed = false;
        try {
            const result = await run;
            installed = result.installed;
            if (result.installed) {
                this._lastInstallProgressEvent = undefined;
                this.emitEvent({ kind: 'accounts-changed', timestamp: Date.now() });
                this.emitEvent({ kind: 'models-changed', timestamp: Date.now() });
            }
            return result;
        }
        finally {
            if (this._installInflight === run) {
                this._installInflight = undefined;
                const hadProgress = this._lastInstallProgressEvent !== undefined;
                this._lastInstallProgressEvent = undefined;
                if (!installed && hadProgress) {
                    this.emitEvent({ kind: 'cli-install-progress', timestamp: Date.now() });
                }
            }
        }
    }
    /* ── CLI 会话磁盘存储统计与维护 RPC ──────────────────────────────── */
    async getStorageStats() {
        return this.getStorageStatsInternal(0);
    }
    resolveStorageTarget() {
        const cli = this._options.resolveCli?.();
        if (!cli)
            return { ok: false, result: storageError('未找到官方 agy CLI') };
        try {
            const account = this.resolveAccount();
            return { ok: true, cli, account, cliHome: account.system ? undefined : account.home };
        }
        catch (error) {
            return { ok: false, result: storageError(redactSensitiveText(errorMessage(error))) };
        }
    }
    async getStorageStatsInternal(depth) {
        const target = this.resolveStorageTarget();
        if (!target.ok)
            return target.result;
        const { cli, account, cliHome } = target;
        let lock = this._storageLock.lockFor(cliHome);
        while (lock.maintenanceCount > 0) {
            await lock.maintenanceTail;
            try {
                const current = this.resolveAccount();
                if (current.id !== account.id) {
                    if (depth < 1)
                        return this.getStorageStatsInternal(depth + 1);
                    break;
                }
            }
            catch (error) {
                return storageError(redactSensitiveText(errorMessage(error)));
            }
            lock = this._storageLock.lockFor(cliHome);
        }
        if (lock.statsInflight)
            return lock.statsInflight;
        const run = (async () => {
            try {
                const summary = await fetchAgyConversationsSummary(cli.run, cli.cliPath, cliHome);
                return {
                    status: 'ok',
                    count: summary.count,
                    totalSize: summary.totalSize,
                    ...(summary.backupsSize ? { backupsSize: summary.backupsSize } : {}),
                };
            }
            catch (error) {
                return storageError(redactSensitiveText(errorMessage(error)));
            }
        })();
        lock.statsInflight = run;
        try {
            return await run;
        }
        finally {
            if (lock.statsInflight === run)
                lock.statsInflight = undefined;
            this._storageLock.prune(cliHome, lock);
        }
    }
    async maintainStorage(request) {
        const parsed = parseMaintainStorageRequest(request);
        const target = this.resolveStorageTarget();
        if (!target.ok)
            return target.result;
        const { cli, account, cliHome } = target;
        try {
            return await this._storageLock.runExclusive(cliHome, async () => {
                const outcome = await maintainAgyConversations(cli.run, cli.cliPath, parsed.action, cliHome);
                this._options.log?.info(`antigravity-acp: 会话存储维护完成（action=${parsed.action}，账号=${account.id}，剩余=${outcome.summary.count}/${outcome.summary.totalSize}）`);
                return {
                    status: 'ok',
                    count: outcome.summary.count,
                    totalSize: outcome.summary.totalSize,
                    ...(outcome.summary.backupsSize ? { backupsSize: outcome.summary.backupsSize } : {}),
                    message: outcome.detail,
                };
            });
        }
        catch (error) {
            return storageError(redactSensitiveText(errorMessage(error)));
        }
    }
    /* ── 套餐额度 RPC ────────────────────────────────────────────────── */
    async readQuota(request) {
        return this._quotaStore.read(request);
    }
    /* ── 内部方法 ────────────────────────────────────────────────────── */
    buildAccountsResult(message) {
        const snap = this._options.accounts.snapshot();
        return { ...snap, cliInstalled: this.hasCli(), ...(message ? { message } : {}) };
    }
    hasCli() {
        return this._options.resolveCli?.() !== undefined;
    }
    resolveAccount(id) {
        const found = id ? this._options.accounts.resolve(id) : this._options.accounts.active();
        if (!found)
            throw new Error('账号不存在或已删除');
        return { id: found.id, home: found.home, system: found.system, revision: found.revision };
    }
}
//# sourceMappingURL=service.js.map