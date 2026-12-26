/**
 * Host 与 Web Client 共享的单一声明式 Typert RPC 契约（零 Node 依赖）。
 *
 * - 全部 12 个一元方法 + 1 个实时事件流方法（`watchEvents`）从同一张方法表派生；
 * - 所有请求与响应均做深层运行时校验（包括嵌套数组元素与联合枚举），杜绝浅校验强转；
 * - Host 与 Client 共享命名空间匹配辅助与类型推导，消除 4 处手工同步。
 */
import type { InvocationDescriptor, TypertCodec } from '@deepseek-ai/dsh-typert-protocol';
export declare const PACKAGE_NAME = "dsh-bundle-antigravity-acp";
export declare const REMOTE_SERVICE_NAME = "antigravity";
export declare const PROVIDER_ID = "antigravity-acp";
export declare const SETTINGS_ENTRY_ID = "llm-antigravity-acp";
export interface SettingsNamespaceLike {
    ns?: string;
    revision?: number;
    value?: Record<string, unknown>;
}
/** 兼容精确 `llm-antigravity-acp` 与带前缀 `include:llm-antigravity-acp`。 */
export declare function isMatchingSettingsNamespaceId(ns: string | undefined, activeNs?: string | null): boolean;
/** 从设置文档命名空间列表中定位本插件的条目。 */
export declare function matchSettingsNamespace<T extends SettingsNamespaceLike>(namespaces: readonly T[] | undefined): T | undefined;
export declare const QUOTA_ERROR_CODES: readonly ["cli-missing", "token-missing", "verification-required", "request-failed", "bad-response"];
export type QuotaErrorCode = (typeof QUOTA_ERROR_CODES)[number];
export interface QuotaBucket {
    name: string;
    description?: string;
    window?: string;
    remainingFraction?: number;
    remainingPct?: number;
    remainingAmount?: number;
    resetTime?: string;
    disabled: boolean;
}
export interface QuotaGroup {
    id?: string;
    name: string;
    description?: string;
    models?: string[];
    buckets: QuotaBucket[];
}
export type QuotaSnapshotStatus = 'ok' | 'error' | 'loading';
export interface QuotaSnapshot {
    status: QuotaSnapshotStatus;
    updatedAt: string;
    accountId?: string;
    plan?: string;
    groups: QuotaGroup[];
    requestedModel?: string;
    /** 缓存已超过 TTL、来自重启前磁盘快照，或正等待后台刷新替换。 */
    stale?: boolean;
    /** Host 侧是否正在后台异步刷新（完成后通过 `watchEvents` 推送 `quota-updated`）。 */
    refreshing?: boolean;
    error?: {
        code: QuotaErrorCode;
        message: string;
        verificationUrl?: string;
    };
}
export interface AccountView {
    id: string;
    alias: string;
    email?: string;
    system: boolean;
    active: boolean;
    ready: boolean;
    createdAt: number;
}
export declare const ACCOUNT_AUTH_PHASES: readonly ["idle", "preparing", "waiting", "exchanging", "done", "failed", "cancelled"];
export type AccountAuthPhase = (typeof ACCOUNT_AUTH_PHASES)[number];
export interface AccountAuthView {
    phase: AccountAuthPhase;
    message?: string;
    authUrl?: string;
    accountId?: string;
    startedAt?: number;
}
export interface AccountsResult {
    accounts: AccountView[];
    activeAccountId: string;
    auth: AccountAuthView;
    cliInstalled: boolean;
    message?: string;
}
export interface ModelRowView {
    id: string;
    name: string;
}
export interface ModelsResult {
    status: 'ok' | 'error';
    models: ModelRowView[];
    message?: string;
}
export interface InstallCliResult {
    installed: boolean;
    message: string;
}
export type StorageMaintenanceAction = 'compact' | 'clean-old';
export interface MaintainStorageRequest {
    action: StorageMaintenanceAction;
}
export interface StorageStatsResult {
    status: 'ok' | 'error';
    count: number;
    totalSize: string;
    backupsSize?: string;
    message?: string;
}
export declare const CLI_INSTALL_PHASES: readonly ["manifest", "downloading", "verifying", "writing"];
export type CliInstallPhase = (typeof CLI_INSTALL_PHASES)[number];
export interface CliInstallProgress {
    phase: CliInstallPhase;
    version?: string;
    downloadedBytes?: number;
    totalBytes?: number;
    percent?: number;
    bytesPerSecond?: number;
}
export declare const ANTIGRAVITY_EVENT_KINDS: readonly ["accounts-changed", "auth-changed", "quota-invalidated", "quota-updated", "models-changed", "cli-install-progress"];
export type AntigravityEventKind = (typeof ANTIGRAVITY_EVENT_KINDS)[number];
export interface AntigravityEvent {
    kind: AntigravityEventKind;
    accountId?: string;
    snapshot?: QuotaSnapshot;
    message?: string;
    installProgress?: CliInstallProgress;
    timestamp: number;
}
export type ReadQuotaMode = 'swr' | 'sync';
export interface ReadQuotaRequest {
    force?: boolean;
    model?: string;
    accountId?: string;
    /** `'swr'` 毫秒级非阻塞返回并后台异步刷新推送；省略或 `'sync'` 保持同步等待语义。 */
    mode?: ReadQuotaMode;
}
export interface ListModelsRequest {
    force?: boolean;
}
export interface StartLoginRequest {
    mode: 'add' | 'relogin';
    id?: string;
    alias?: string;
}
export interface ImportRefreshTokenRequest {
    mode?: 'add' | 'relogin';
    id?: string;
    alias?: string;
    refreshToken: string;
}
export interface SubmitCallbackRequest {
    callbackUrl: string;
}
export interface AccountIdRequest {
    id: string;
}
export declare function parseReadQuotaRequest(value: unknown): ReadQuotaRequest | undefined;
export declare function parseQuotaSnapshot(value: unknown): QuotaSnapshot;
export declare function parseListModelsRequest(value: unknown): ListModelsRequest | undefined;
export declare function parseModelsResult(value: unknown): ModelsResult;
export declare function parseStartLoginRequest(value: unknown): StartLoginRequest;
export declare function parseImportRefreshTokenRequest(value: unknown): ImportRefreshTokenRequest;
export declare function parseSubmitCallbackRequest(value: unknown): SubmitCallbackRequest;
export declare function parseAccountIdRequest(value: unknown): AccountIdRequest;
export declare function parseAccountsResult(value: unknown): AccountsResult;
export declare function parseInstallCliResult(value: unknown): InstallCliResult;
export declare function parseMaintainStorageRequest(value: unknown): MaintainStorageRequest;
export declare function parseStorageStatsResult(value: unknown): StorageStatsResult;
export declare function parseCliInstallProgress(value: unknown): CliInstallProgress;
export declare function parseAntigravityEvent(value: unknown): AntigravityEvent;
export declare const ANTIGRAVITY_RPC_SPEC: {
    readonly readQuota: {
        readonly kind: "unary";
        readonly req: {
            readonly typeSymbol: "dsh-bundle-antigravity-acp#ReadQuotaRequest";
            readonly parse: typeof parseReadQuotaRequest;
            readonly optional: true;
        };
        readonly res: TypertCodec<QuotaSnapshot>;
    };
    readonly listModels: {
        readonly kind: "unary";
        readonly req: {
            readonly typeSymbol: "dsh-bundle-antigravity-acp#ListModelsRequest";
            readonly parse: typeof parseListModelsRequest;
            readonly optional: true;
        };
        readonly res: TypertCodec<ModelsResult>;
    };
    readonly listAccounts: {
        readonly kind: "unary";
        readonly res: TypertCodec<AccountsResult>;
    };
    readonly startAccountLogin: {
        readonly kind: "unary";
        readonly req: {
            readonly typeSymbol: "dsh-bundle-antigravity-acp#StartLoginRequest";
            readonly parse: typeof parseStartLoginRequest;
        };
        readonly res: TypertCodec<AccountsResult>;
    };
    readonly importAccountRefreshToken: {
        readonly kind: "unary";
        readonly req: {
            readonly typeSymbol: "dsh-bundle-antigravity-acp#ImportRefreshTokenRequest";
            readonly parse: typeof parseImportRefreshTokenRequest;
        };
        readonly res: TypertCodec<AccountsResult>;
    };
    readonly submitAccountCallback: {
        readonly kind: "unary";
        readonly req: {
            readonly typeSymbol: "dsh-bundle-antigravity-acp#SubmitCallbackRequest";
            readonly parse: typeof parseSubmitCallbackRequest;
        };
        readonly res: TypertCodec<AccountsResult>;
    };
    readonly cancelAccountLogin: {
        readonly kind: "unary";
        readonly res: TypertCodec<AccountsResult>;
    };
    readonly activateAccount: {
        readonly kind: "unary";
        readonly req: {
            readonly typeSymbol: "dsh-bundle-antigravity-acp#AccountIdRequest";
            readonly parse: typeof parseAccountIdRequest;
        };
        readonly res: TypertCodec<AccountsResult>;
    };
    readonly removeAccount: {
        readonly kind: "unary";
        readonly req: {
            readonly typeSymbol: "dsh-bundle-antigravity-acp#AccountIdRequest";
            readonly parse: typeof parseAccountIdRequest;
        };
        readonly res: TypertCodec<AccountsResult>;
    };
    readonly installCli: {
        readonly kind: "unary";
        readonly res: TypertCodec<InstallCliResult>;
    };
    readonly getStorageStats: {
        readonly kind: "unary";
        readonly res: TypertCodec<StorageStatsResult>;
    };
    readonly maintainStorage: {
        readonly kind: "unary";
        readonly req: {
            readonly typeSymbol: "dsh-bundle-antigravity-acp#MaintainStorageRequest";
            readonly parse: typeof parseMaintainStorageRequest;
        };
        readonly res: TypertCodec<StorageStatsResult>;
    };
    readonly watchEvents: {
        readonly kind: "stream";
        readonly res: TypertCodec<AntigravityEvent>;
    };
};
export type AntigravityRpcMethodName = keyof typeof ANTIGRAVITY_RPC_SPEC;
/** 从唯一方法表派生的客户端远程代理接口（兼容 Gateway 直接返回或信封包装）。 */
export interface AntigravityRawRemoteFace {
    readQuota?(req?: ReadQuotaRequest): Promise<unknown>;
    listModels?(req?: ListModelsRequest): Promise<unknown>;
    listAccounts?(): Promise<unknown>;
    startAccountLogin?(req: StartLoginRequest): Promise<unknown>;
    importAccountRefreshToken?(req: ImportRefreshTokenRequest): Promise<unknown>;
    submitAccountCallback?(req: SubmitCallbackRequest): Promise<unknown>;
    cancelAccountLogin?(): Promise<unknown>;
    activateAccount?(req: AccountIdRequest): Promise<unknown>;
    removeAccount?(req: AccountIdRequest): Promise<unknown>;
    installCli?(): Promise<unknown>;
    getStorageStats?(): Promise<unknown>;
    maintainStorage?(req: MaintainStorageRequest): Promise<unknown>;
    watchEvents?(signal?: AbortSignal): AsyncIterable<unknown> | Promise<AsyncIterable<unknown>>;
}
export declare const ANTIGRAVITY_REMOTE_INVOCATIONS: readonly InvocationDescriptor[];
