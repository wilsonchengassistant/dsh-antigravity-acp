import { isRecord } from './guards.js';
export const PACKAGE_NAME = 'dsh-bundle-antigravity-acp';
export const REMOTE_SERVICE_NAME = 'antigravity';
export const PROVIDER_ID = 'antigravity-acp';
export const SETTINGS_ENTRY_ID = 'llm-antigravity-acp';
/** 兼容精确 `llm-antigravity-acp` 与带前缀 `include:llm-antigravity-acp`。 */
export function isMatchingSettingsNamespaceId(ns, activeNs) {
    if (!ns)
        return true;
    if (activeNs && ns === activeNs)
        return true;
    return ns === SETTINGS_ENTRY_ID || ns.endsWith(`:${SETTINGS_ENTRY_ID}`);
}
/** 从设置文档命名空间列表中定位本插件的条目。 */
export function matchSettingsNamespace(namespaces) {
    if (!namespaces?.length)
        return undefined;
    return (namespaces.find((item) => item?.ns === SETTINGS_ENTRY_ID) ??
        namespaces.find((item) => typeof item?.ns === 'string' && item.ns.endsWith(`:${SETTINGS_ENTRY_ID}`)));
}
/* ── 共享 DTO 类型 ─────────────────────────────────────────────────── */
export const QUOTA_ERROR_CODES = [
    'cli-missing',
    'token-missing',
    'verification-required',
    'request-failed',
    'bad-response',
];
export const ACCOUNT_AUTH_PHASES = [
    'idle',
    'preparing',
    'waiting',
    'exchanging',
    'done',
    'failed',
    'cancelled',
];
export const CLI_INSTALL_PHASES = ['manifest', 'downloading', 'verifying', 'writing'];
export const ANTIGRAVITY_EVENT_KINDS = [
    'accounts-changed',
    'auth-changed',
    'quota-invalidated',
    'quota-updated',
    'models-changed',
    'cli-install-progress',
];
/* ── 严格深层运行时校验（Host 与 Client 共用） ─────────────────────── */
const QUOTA_ERROR_CODE_SET = new Set(QUOTA_ERROR_CODES);
const AUTH_PHASE_SET = new Set(ACCOUNT_AUTH_PHASES);
const CLI_INSTALL_PHASE_SET = new Set(CLI_INSTALL_PHASES);
const EVENT_KIND_SET = new Set(ANTIGRAVITY_EVENT_KINDS);
function strictCodec(typeSymbol, parse) {
    const schema = { parse };
    return { mode: 'strict', typeSymbol, create: () => schema };
}
function assertOptionalString(value, label) {
    if (value === undefined)
        return undefined;
    if (typeof value !== 'string')
        throw new TypeError(`Invalid ${label}`);
    return value;
}
function assertOptionalFiniteNumber(value, label) {
    if (value === undefined)
        return undefined;
    if (typeof value !== 'number' || !Number.isFinite(value))
        throw new TypeError(`Invalid ${label}`);
    return value;
}
function parseQuotaBucket(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid QuotaBucket');
    if (typeof value.name !== 'string')
        throw new TypeError('Invalid QuotaBucket.name');
    if (typeof value.disabled !== 'boolean')
        throw new TypeError('Invalid QuotaBucket.disabled');
    const description = assertOptionalString(value.description, 'QuotaBucket.description');
    const win = assertOptionalString(value.window, 'QuotaBucket.window');
    const remainingFraction = assertOptionalFiniteNumber(value.remainingFraction, 'QuotaBucket.remainingFraction');
    const remainingPct = assertOptionalFiniteNumber(value.remainingPct, 'QuotaBucket.remainingPct');
    const remainingAmount = assertOptionalFiniteNumber(value.remainingAmount, 'QuotaBucket.remainingAmount');
    const resetTime = assertOptionalString(value.resetTime, 'QuotaBucket.resetTime');
    return {
        name: value.name,
        ...(description === undefined ? {} : { description }),
        ...(win === undefined ? {} : { window: win }),
        ...(remainingFraction === undefined ? {} : { remainingFraction }),
        ...(remainingPct === undefined ? {} : { remainingPct }),
        ...(remainingAmount === undefined ? {} : { remainingAmount }),
        ...(resetTime === undefined ? {} : { resetTime }),
        disabled: value.disabled,
    };
}
function parseQuotaGroup(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid QuotaGroup');
    if (typeof value.name !== 'string')
        throw new TypeError('Invalid QuotaGroup.name');
    if (!Array.isArray(value.buckets))
        throw new TypeError('Invalid QuotaGroup.buckets');
    const id = assertOptionalString(value.id, 'QuotaGroup.id');
    const description = assertOptionalString(value.description, 'QuotaGroup.description');
    let models;
    if (value.models !== undefined) {
        if (!Array.isArray(value.models) || !value.models.every((m) => typeof m === 'string')) {
            throw new TypeError('Invalid QuotaGroup.models');
        }
        models = value.models;
    }
    return {
        ...(id === undefined ? {} : { id }),
        name: value.name,
        ...(description === undefined ? {} : { description }),
        ...(models === undefined ? {} : { models }),
        buckets: value.buckets.map(parseQuotaBucket),
    };
}
export function parseReadQuotaRequest(value) {
    if (value === undefined || value === null)
        return undefined;
    if (!isRecord(value))
        throw new TypeError('Invalid ReadQuotaRequest');
    const { force, model, accountId, mode } = value;
    if (force !== undefined && typeof force !== 'boolean')
        throw new TypeError('Invalid ReadQuotaRequest.force');
    if (model !== undefined && (typeof model !== 'string' || !model.trim()))
        throw new TypeError('Invalid ReadQuotaRequest.model');
    if (accountId !== undefined && (typeof accountId !== 'string' || !accountId.trim())) {
        throw new TypeError('Invalid ReadQuotaRequest.accountId');
    }
    if (mode !== undefined && mode !== 'swr' && mode !== 'sync') {
        throw new TypeError('Invalid ReadQuotaRequest.mode');
    }
    return {
        ...(force === undefined ? {} : { force }),
        ...(model === undefined ? {} : { model: model.trim() }),
        ...(accountId === undefined ? {} : { accountId: accountId.trim() }),
        ...(mode === undefined ? {} : { mode }),
    };
}
export function parseQuotaSnapshot(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid QuotaSnapshot');
    if (value.status !== 'ok' && value.status !== 'error' && value.status !== 'loading') {
        throw new TypeError('Invalid QuotaSnapshot.status');
    }
    if (typeof value.updatedAt !== 'string')
        throw new TypeError('Invalid QuotaSnapshot.updatedAt');
    if (!Array.isArray(value.groups))
        throw new TypeError('Invalid QuotaSnapshot.groups');
    const accountId = assertOptionalString(value.accountId, 'QuotaSnapshot.accountId');
    const plan = assertOptionalString(value.plan, 'QuotaSnapshot.plan');
    const requestedModel = assertOptionalString(value.requestedModel, 'QuotaSnapshot.requestedModel');
    if (value.stale !== undefined && typeof value.stale !== 'boolean') {
        throw new TypeError('Invalid QuotaSnapshot.stale');
    }
    if (value.refreshing !== undefined && typeof value.refreshing !== 'boolean') {
        throw new TypeError('Invalid QuotaSnapshot.refreshing');
    }
    let error;
    if (value.error !== undefined) {
        if (!isRecord(value.error))
            throw new TypeError('Invalid QuotaSnapshot.error');
        if (typeof value.error.code !== 'string' || !QUOTA_ERROR_CODE_SET.has(value.error.code)) {
            throw new TypeError('Invalid QuotaSnapshot.error.code');
        }
        if (typeof value.error.message !== 'string')
            throw new TypeError('Invalid QuotaSnapshot.error.message');
        const verificationUrl = assertOptionalString(value.error.verificationUrl, 'QuotaSnapshot.error.verificationUrl');
        error = {
            code: value.error.code,
            message: value.error.message,
            ...(verificationUrl === undefined ? {} : { verificationUrl }),
        };
    }
    return {
        status: value.status,
        updatedAt: value.updatedAt,
        ...(accountId === undefined ? {} : { accountId }),
        ...(plan === undefined ? {} : { plan }),
        groups: value.groups.map(parseQuotaGroup),
        ...(requestedModel === undefined ? {} : { requestedModel }),
        ...(value.stale === undefined ? {} : { stale: value.stale }),
        ...(value.refreshing === undefined ? {} : { refreshing: value.refreshing }),
        ...(error === undefined ? {} : { error }),
    };
}
export function parseListModelsRequest(value) {
    if (value === undefined || value === null)
        return undefined;
    if (!isRecord(value))
        throw new TypeError('Invalid ListModelsRequest');
    if (value.force !== undefined && typeof value.force !== 'boolean') {
        throw new TypeError('Invalid ListModelsRequest.force');
    }
    return value.force === undefined ? {} : { force: value.force };
}
export function parseModelsResult(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid ModelsResult');
    if (value.status !== 'ok' && value.status !== 'error')
        throw new TypeError('Invalid ModelsResult.status');
    if (!Array.isArray(value.models))
        throw new TypeError('Invalid ModelsResult.models');
    const models = value.models.map((item) => {
        if (!isRecord(item) || typeof item.id !== 'string' || typeof item.name !== 'string') {
            throw new TypeError('Invalid ModelsResult.models item');
        }
        return { id: item.id, name: item.name };
    });
    const message = assertOptionalString(value.message, 'ModelsResult.message');
    return {
        status: value.status,
        models,
        ...(message === undefined ? {} : { message }),
    };
}
export function parseStartLoginRequest(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid StartLoginRequest');
    if (value.mode !== 'add' && value.mode !== 'relogin')
        throw new TypeError('Invalid StartLoginRequest.mode');
    const { id, alias } = value;
    if (id !== undefined && (typeof id !== 'string' || !id.trim()))
        throw new TypeError('Invalid StartLoginRequest.id');
    if (alias !== undefined && typeof alias !== 'string')
        throw new TypeError('Invalid StartLoginRequest.alias');
    if (value.mode === 'relogin' && !id)
        throw new TypeError('StartLoginRequest.id is required for relogin');
    return {
        mode: value.mode,
        ...(id === undefined ? {} : { id: id.trim() }),
        ...(alias === undefined ? {} : { alias: alias.slice(0, 80) }),
    };
}
export function parseImportRefreshTokenRequest(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid ImportRefreshTokenRequest');
    const mode = value.mode === undefined ? 'add' : value.mode;
    if (mode !== 'add' && mode !== 'relogin')
        throw new TypeError('Invalid ImportRefreshTokenRequest.mode');
    const { id, alias, refreshToken } = value;
    if (id !== undefined && (typeof id !== 'string' || !id.trim())) {
        throw new TypeError('Invalid ImportRefreshTokenRequest.id');
    }
    if (alias !== undefined && typeof alias !== 'string')
        throw new TypeError('Invalid ImportRefreshTokenRequest.alias');
    if (mode === 'relogin' && !id)
        throw new TypeError('ImportRefreshTokenRequest.id is required for relogin');
    if (typeof refreshToken !== 'string' || !refreshToken.trim()) {
        throw new TypeError('Invalid ImportRefreshTokenRequest.refreshToken');
    }
    return {
        mode,
        ...(id === undefined ? {} : { id: id.trim() }),
        ...(alias === undefined ? {} : { alias: alias.slice(0, 80) }),
        refreshToken: refreshToken.slice(0, 8192),
    };
}
export function parseSubmitCallbackRequest(value) {
    if (!isRecord(value) || typeof value.callbackUrl !== 'string') {
        throw new TypeError('Invalid SubmitCallbackRequest');
    }
    return { callbackUrl: value.callbackUrl.slice(0, 4096) };
}
export function parseAccountIdRequest(value) {
    if (!isRecord(value) || typeof value.id !== 'string' || !value.id.trim()) {
        throw new TypeError('Invalid AccountIdRequest');
    }
    return { id: value.id.trim() };
}
function parseAccountView(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid AccountView');
    if (typeof value.id !== 'string')
        throw new TypeError('Invalid AccountView.id');
    if (typeof value.alias !== 'string')
        throw new TypeError('Invalid AccountView.alias');
    const email = assertOptionalString(value.email, 'AccountView.email');
    if (typeof value.system !== 'boolean')
        throw new TypeError('Invalid AccountView.system');
    if (typeof value.active !== 'boolean')
        throw new TypeError('Invalid AccountView.active');
    if (typeof value.ready !== 'boolean')
        throw new TypeError('Invalid AccountView.ready');
    if (typeof value.createdAt !== 'number' || !Number.isFinite(value.createdAt)) {
        throw new TypeError('Invalid AccountView.createdAt');
    }
    return {
        id: value.id,
        alias: value.alias,
        ...(email === undefined ? {} : { email }),
        system: value.system,
        active: value.active,
        ready: value.ready,
        createdAt: value.createdAt,
    };
}
function parseAccountAuthView(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid AccountAuthView');
    if (typeof value.phase !== 'string' || !AUTH_PHASE_SET.has(value.phase)) {
        throw new TypeError('Invalid AccountAuthView.phase');
    }
    const message = assertOptionalString(value.message, 'AccountAuthView.message');
    const authUrl = assertOptionalString(value.authUrl, 'AccountAuthView.authUrl');
    const accountId = assertOptionalString(value.accountId, 'AccountAuthView.accountId');
    const startedAt = assertOptionalFiniteNumber(value.startedAt, 'AccountAuthView.startedAt');
    return {
        phase: value.phase,
        ...(message === undefined ? {} : { message }),
        ...(authUrl === undefined ? {} : { authUrl }),
        ...(accountId === undefined ? {} : { accountId }),
        ...(startedAt === undefined ? {} : { startedAt }),
    };
}
export function parseAccountsResult(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid AccountsResult');
    if (!Array.isArray(value.accounts))
        throw new TypeError('Invalid AccountsResult.accounts');
    if (typeof value.activeAccountId !== 'string')
        throw new TypeError('Invalid AccountsResult.activeAccountId');
    if (typeof value.cliInstalled !== 'boolean')
        throw new TypeError('Invalid AccountsResult.cliInstalled');
    const message = assertOptionalString(value.message, 'AccountsResult.message');
    return {
        accounts: value.accounts.map(parseAccountView),
        activeAccountId: value.activeAccountId,
        auth: parseAccountAuthView(value.auth),
        cliInstalled: value.cliInstalled,
        ...(message === undefined ? {} : { message }),
    };
}
export function parseInstallCliResult(value) {
    if (!isRecord(value) || typeof value.installed !== 'boolean' || typeof value.message !== 'string') {
        throw new TypeError('Invalid InstallCliResult');
    }
    return { installed: value.installed, message: value.message };
}
export function parseMaintainStorageRequest(value) {
    if (!isRecord(value) || (value.action !== 'compact' && value.action !== 'clean-old')) {
        throw new TypeError('Invalid MaintainStorageRequest');
    }
    return { action: value.action };
}
export function parseStorageStatsResult(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid StorageStatsResult');
    if (value.status !== 'ok' && value.status !== 'error')
        throw new TypeError('Invalid StorageStatsResult.status');
    if (typeof value.count !== 'number' || !Number.isFinite(value.count)) {
        throw new TypeError('Invalid StorageStatsResult.count');
    }
    if (typeof value.totalSize !== 'string')
        throw new TypeError('Invalid StorageStatsResult.totalSize');
    const backupsSize = assertOptionalString(value.backupsSize, 'StorageStatsResult.backupsSize');
    const message = assertOptionalString(value.message, 'StorageStatsResult.message');
    return {
        status: value.status,
        count: value.count,
        totalSize: value.totalSize,
        ...(backupsSize === undefined ? {} : { backupsSize }),
        ...(message === undefined ? {} : { message }),
    };
}
function assertOptionalNonNegativeNumber(value, field) {
    if (value === undefined)
        return undefined;
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
        throw new TypeError(`Invalid ${field}`);
    }
    return value;
}
export function parseCliInstallProgress(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid CliInstallProgress');
    if (typeof value.phase !== 'string' || !CLI_INSTALL_PHASE_SET.has(value.phase)) {
        throw new TypeError('Invalid CliInstallProgress.phase');
    }
    const version = assertOptionalString(value.version, 'CliInstallProgress.version');
    const downloadedBytes = assertOptionalNonNegativeNumber(value.downloadedBytes, 'CliInstallProgress.downloadedBytes');
    const totalBytes = assertOptionalNonNegativeNumber(value.totalBytes, 'CliInstallProgress.totalBytes');
    const percent = assertOptionalNonNegativeNumber(value.percent, 'CliInstallProgress.percent');
    if (percent !== undefined && percent > 100) {
        throw new TypeError('Invalid CliInstallProgress.percent');
    }
    const bytesPerSecond = assertOptionalNonNegativeNumber(value.bytesPerSecond, 'CliInstallProgress.bytesPerSecond');
    return {
        phase: value.phase,
        ...(version === undefined ? {} : { version }),
        ...(downloadedBytes === undefined ? {} : { downloadedBytes }),
        ...(totalBytes === undefined ? {} : { totalBytes }),
        ...(percent === undefined ? {} : { percent }),
        ...(bytesPerSecond === undefined ? {} : { bytesPerSecond }),
    };
}
export function parseAntigravityEvent(value) {
    if (!isRecord(value))
        throw new TypeError('Invalid AntigravityEvent');
    if (typeof value.kind !== 'string' || !EVENT_KIND_SET.has(value.kind)) {
        throw new TypeError('Invalid AntigravityEvent.kind');
    }
    const accountId = assertOptionalString(value.accountId, 'AntigravityEvent.accountId');
    const snapshot = value.snapshot === undefined ? undefined : parseQuotaSnapshot(value.snapshot);
    const message = assertOptionalString(value.message, 'AntigravityEvent.message');
    const installProgress = value.installProgress === undefined ? undefined : parseCliInstallProgress(value.installProgress);
    if (typeof value.timestamp !== 'number' || !Number.isFinite(value.timestamp)) {
        throw new TypeError('Invalid AntigravityEvent.timestamp');
    }
    return {
        kind: value.kind,
        ...(accountId === undefined ? {} : { accountId }),
        ...(snapshot === undefined ? {} : { snapshot }),
        ...(message === undefined ? {} : { message }),
        ...(installProgress === undefined ? {} : { installProgress }),
        timestamp: value.timestamp,
    };
}
/* ── 单一声明式方法表与自动派生的 Typert 描述符 ─────────────────────── */
const accountsResultCodec = strictCodec(`${PACKAGE_NAME}#AccountsResult`, parseAccountsResult);
const storageStatsCodec = strictCodec(`${PACKAGE_NAME}#StorageStatsResult`, parseStorageStatsResult);
export const ANTIGRAVITY_RPC_SPEC = {
    readQuota: {
        kind: 'unary',
        req: { typeSymbol: `${PACKAGE_NAME}#ReadQuotaRequest`, parse: parseReadQuotaRequest, optional: true },
        res: strictCodec(`${PACKAGE_NAME}#QuotaSnapshot`, parseQuotaSnapshot),
    },
    listModels: {
        kind: 'unary',
        req: { typeSymbol: `${PACKAGE_NAME}#ListModelsRequest`, parse: parseListModelsRequest, optional: true },
        res: strictCodec(`${PACKAGE_NAME}#ModelsResult`, parseModelsResult),
    },
    listAccounts: { kind: 'unary', res: accountsResultCodec },
    startAccountLogin: {
        kind: 'unary',
        req: { typeSymbol: `${PACKAGE_NAME}#StartLoginRequest`, parse: parseStartLoginRequest },
        res: accountsResultCodec,
    },
    importAccountRefreshToken: {
        kind: 'unary',
        req: { typeSymbol: `${PACKAGE_NAME}#ImportRefreshTokenRequest`, parse: parseImportRefreshTokenRequest },
        res: accountsResultCodec,
    },
    submitAccountCallback: {
        kind: 'unary',
        req: { typeSymbol: `${PACKAGE_NAME}#SubmitCallbackRequest`, parse: parseSubmitCallbackRequest },
        res: accountsResultCodec,
    },
    cancelAccountLogin: { kind: 'unary', res: accountsResultCodec },
    activateAccount: {
        kind: 'unary',
        req: { typeSymbol: `${PACKAGE_NAME}#AccountIdRequest`, parse: parseAccountIdRequest },
        res: accountsResultCodec,
    },
    removeAccount: {
        kind: 'unary',
        req: { typeSymbol: `${PACKAGE_NAME}#AccountIdRequest`, parse: parseAccountIdRequest },
        res: accountsResultCodec,
    },
    installCli: {
        kind: 'unary',
        res: strictCodec(`${PACKAGE_NAME}#InstallCliResult`, parseInstallCliResult),
    },
    getStorageStats: { kind: 'unary', res: storageStatsCodec },
    maintainStorage: {
        kind: 'unary',
        req: { typeSymbol: `${PACKAGE_NAME}#MaintainStorageRequest`, parse: parseMaintainStorageRequest },
        res: storageStatsCodec,
    },
    watchEvents: {
        kind: 'stream',
        res: strictCodec(`${PACKAGE_NAME}#AntigravityEvent`, parseAntigravityEvent),
    },
};
function buildInvocationDescriptor(method, spec) {
    if (spec.kind === 'stream') {
        return {
            id: `${PACKAGE_NAME}#${REMOTE_SERVICE_NAME}/${method}`,
            service: REMOTE_SERVICE_NAME,
            namespace: REMOTE_SERVICE_NAME,
            method,
            mode: 'stream',
            invocation: { kind: 'direct' },
            parameters: [],
            cancellation: { parameter: 'signal' },
            result: spec.res,
        };
    }
    return {
        id: `${PACKAGE_NAME}#${REMOTE_SERVICE_NAME}/${method}`,
        service: REMOTE_SERVICE_NAME,
        namespace: REMOTE_SERVICE_NAME,
        method,
        invocation: { kind: 'direct' },
        parameters: spec.req
            ? [
                {
                    name: 'request',
                    wire: 'request',
                    source: 'json',
                    ...(spec.req.optional ? { acceptsUndefined: true } : {}),
                    codec: strictCodec(spec.req.typeSymbol, spec.req.parse),
                },
            ]
            : [],
        result: spec.res,
    };
}
export const ANTIGRAVITY_REMOTE_INVOCATIONS = Object.entries(ANTIGRAVITY_RPC_SPEC).map(([method, spec]) => buildInvocationDescriptor(method, spec));
//# sourceMappingURL=rpc-contract.js.map