import type { AgyAuthDriver } from './agy-auth-driver.js';
import { type AccountsLogger } from './auth-tx.js';
import { extractRefreshTokenInput } from './rt-parser.js';
import { type AccountAuthView, type AccountView, type ResolvedAccount } from './types.js';
export { extractRefreshTokenInput };
export interface AccountsSnapshot {
    accounts: AccountView[];
    activeAccountId: string;
    auth: AccountAuthView;
}
export interface AccountActionResult {
    snapshot: AccountsSnapshot;
    message: string;
}
export interface AccountsManagerOptions {
    baseDir: string;
    homeDir?: string;
    now?: () => number;
    randomId?: () => string;
    /** 官方 `agy` 登录与登录态探测驱动；未注入时仅能管理已有目录与切换账号。 */
    authDriver?: AgyAuthDriver;
    openBrowser?: (url: string) => Promise<boolean>;
    loginTimeoutMs?: number;
    /**
     * 替换（relogin）或删除隔离账号目录前的退位钩子：
     * 由宿主负责将持有该账号目录句柄的常驻 ACP 进程优雅退位并等待进程退出，
     * 避免 Windows 下 `EPERM/EBUSY` 导致替换失败或静默残留凭据目录。
     */
    beforeReplaceOrRemoveAccountDir?: (accountId: string) => Promise<void>;
    onChange?: () => void;
    log?: AccountsLogger;
}
export interface AccountChangeEvent {
    readonly kind: 'activate' | 'remove' | 'login';
    readonly accountId: string;
}
export declare class AccountsManager {
    private file;
    private auth;
    private activeOp;
    private authReset?;
    private disposed;
    private systemProbeState;
    private systemEmail;
    private systemCheckedAt;
    private systemProbeCacheMs;
    private systemProbeInflight?;
    private lastDiskSig;
    private readonly revisions;
    private readonly knownIds;
    private readonly changeListeners;
    private readonly baseDir;
    private readonly homeDir;
    private readonly now;
    private readonly randomId;
    private readonly authDriver;
    private readonly openBrowser;
    private readonly loginTimeoutMs;
    private readonly beforeReplaceOrRemoveAccountDir;
    private readonly onChange;
    private readonly log;
    constructor(options: AccountsManagerOptions);
    /** 订阅账号激活、删除或重登事件（返回退订函数），供额度缓存等联动失效。 */
    subscribe(listener: (event: AccountChangeEvent) => void): () => void;
    /**
     * 异步探测系统账号是否已通过本机官方 `agy` 登录（带 TTL 缓存与并发去重）。
     * - 探测明确回报未登录时立即失效旧状态与邮箱（即使磁盘仍残留过期 token 文件）；
     * - 探测遇到网络/代理抖动或超时等瞬时错误时保留既有状态，避免已登录的系统钥匙串账号
     *   退化为文件探测并误报 `ready: false`，同时改用短冷却以便故障恢复后尽快重探。
     */
    refreshSystemReady(force?: boolean): Promise<boolean>;
    /**
     * 由其他官方在线通道（例如实时 `agy usage --json` 成功）反向确认系统账号已登录。
     * 若尚未拿到邮箱则不拉长探测缓存，以便后续 `listAccounts()` 补齐邮箱。
     */
    markSystemSignedIn(): void;
    snapshot(): AccountsSnapshot;
    active(): ResolvedAccount;
    resolve(id: string): ResolvedAccount | undefined;
    startLogin(input: {
        mode: 'add' | 'relogin';
        id?: string;
        alias?: string;
    }): Promise<AccountActionResult>;
    submitCallback(callbackUrl: string): AccountActionResult;
    /**
     * 通过 refresh_token 导入隔离账号：写入最小过期种子 → 交由官方 `agy login --status` 刷新校验 →
     * 隔离自证通过后原子提交账号目录（支持取消信号透传与失败回滚）。
     */
    importRefreshToken(input: {
        mode?: 'add' | 'relogin';
        id?: string;
        alias?: string;
        refreshToken: string;
    }): Promise<AccountActionResult>;
    cancelLogin(): Promise<AccountActionResult>;
    activate(id: string): AccountActionResult;
    remove(id: string): Promise<AccountActionResult>;
    dispose(): Promise<void>;
    [Symbol.asyncDispose](): Promise<void>;
    private assertReadyForAuth;
    private requireAuthDriver;
    private finishLogin;
    /**
     * 统一的暂存目录提交事务（`finishLogin` 与 `importRefreshToken` 共用）：
     * 返回 `boolean` 表示是否自动切换为当前账号；仅在 `throwOnCancel=false` 且被取消/删除时返回 `undefined`。
     */
    private commitStagedAccount;
    private rollbackMovedTarget;
    private commitNewAccount;
    private runBeforeReplaceOrRemoveAccountDir;
    private setAuth;
    private readDiskSig;
    private emitChange;
    private syncFromDisk;
    private persist;
    private activeRecordId;
    private systemResolved;
    private isSystemReady;
    private replaceAccountDir;
}
