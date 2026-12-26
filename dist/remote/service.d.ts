/**
 * `remote:antigravity` 宿主 Typert RPC 服务。
 *
 * - 复用 `src/shared/rpc-contract.ts` 单一声明式契约（12 个一元方法 + `watchEvents` 实时事件流）；
 * - 复用 `src/shared/retry.ts` 的 HMR 冲突重试与 `src/storage/dir-lock.ts` 的按目录存储锁；
 * - 注意：Cordis Service 方法经 Proxy 调度，实例字段必须使用 TS `private` 而非 ES `#private`。
 */
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { AccountsManager } from '../accounts/manager.js';
import { type CliRun } from '../runtime/agy-cli.js';
import { type AccountIdRequest, type AccountsResult, type AntigravityEvent, type CliInstallProgress, type ImportRefreshTokenRequest, type InstallCliResult, type ListModelsRequest, type MaintainStorageRequest, type ModelsResult, type QuotaSnapshot, type ReadQuotaRequest, type StartLoginRequest, type StorageStatsResult, type SubmitCallbackRequest } from '../shared/rpc-contract.js';
import { createStorageDirLock, type StorageDirLock, withStorageDirLock } from '../storage/dir-lock.js';
export { createStorageDirLock, type StorageDirLock, withStorageDirLock };
export declare function registerAntigravityRemote(ctx: Context): void;
export interface AntigravityRemoteOptions {
    accounts: AccountsManager;
    listModels: (force: boolean) => Promise<ModelsResult>;
    installCli: (onProgress?: (progress: CliInstallProgress, stage: string) => void) => Promise<InstallCliResult>;
    resolveCli?: () => {
        run: CliRun;
        cliPath: string;
    } | undefined;
    /** 从活跃 ACP `session/new` 的 `_meta.antigravity.tier.name` 补齐 `agy usage --json` 缺失的套餐名。 */
    readPlanName?: (accountId: string) => string | undefined;
    /** 持久化额度快照缓存目录（`<cacheDir>/quota-snapshots.json`）；省略时仅内存缓存。 */
    cacheDir?: string;
    /** 可选自定义按目录存储互斥锁；默认使用模块共享锁，与后台一次性会话清理串行互斥。 */
    storageLock?: StorageDirLock;
    log?: {
        info(message: string): void;
        warn(message: string, error?: unknown): void;
    };
}
export declare class AntigravityRemoteService extends TypertRemoteService {
    private readonly _quotaStore;
    private readonly _storageLock;
    private readonly _eventListeners;
    private readonly _disposeController;
    private _installInflight;
    private _lastInstallProgressEvent;
    private readonly _options;
    constructor(ctx: Context, options: AntigravityRemoteOptions);
    /** 向所有已连接的 `watchEvents` 客户端广播状态变化事件。 */
    emitEvent(event: AntigravityEvent): void;
    /** 清理指定账号（或全部）额度缓存，防止重登后返回旧快照或已删账号常驻内存。 */
    invalidateQuotaCache(accountId?: string): void;
    watchEvents(signal?: AbortSignal): AsyncGenerator<AntigravityEvent, void, void>;
    listAccounts(): Promise<AccountsResult>;
    startAccountLogin(request?: StartLoginRequest): Promise<AccountsResult>;
    importAccountRefreshToken(request?: ImportRefreshTokenRequest): Promise<AccountsResult>;
    submitAccountCallback(request?: SubmitCallbackRequest): Promise<AccountsResult>;
    cancelAccountLogin(): Promise<AccountsResult>;
    activateAccount(request?: AccountIdRequest): Promise<AccountsResult>;
    removeAccount(request?: AccountIdRequest): Promise<AccountsResult>;
    listModels(request?: ListModelsRequest): Promise<ModelsResult>;
    installCli(): Promise<InstallCliResult>;
    getStorageStats(): Promise<StorageStatsResult>;
    private resolveStorageTarget;
    private getStorageStatsInternal;
    maintainStorage(request?: MaintainStorageRequest): Promise<StorageStatsResult>;
    readQuota(request?: ReadQuotaRequest): Promise<QuotaSnapshot>;
    private buildAccountsResult;
    private hasCli;
    private resolveAccount;
}
