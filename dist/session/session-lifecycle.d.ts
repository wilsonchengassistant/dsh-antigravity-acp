/**
 * ACP 会话打开 / 恢复 / 分叉生命周期服务与统一模型缺失退位守卫（`#withModelRecovery`）。
 *
 * 将 `openNew` / `resume` / `fork` / `forkEphemeral` 四条路径的模型目录残缺前置拦截、
 * 优雅退位冷启重试、配置校准与错误分级收拢为唯一实现。
 */
import type { SessionConfigOption } from '@agentclientprotocol/sdk';
import { LlmError, type GenerateOptions as LlmGenerateOptions } from '@deepseek-ai/dsh-llm';
import type { McpToolBridge } from '../bridge/mcp-bridge.js';
import { AGY_ADAPTER_ERROR } from '../core/errors.js';
import type { AgentLinkHandlers } from '../protocol/agent-link.js';
import { AgentLink } from '../protocol/agent-link.js';
import type { CatalogStore } from './catalog-store.js';
import type { EvaluatedRecord, LiveSession, SessionCoordinator } from './session-coordinator.js';
import type { SessionMapEntry } from './session-store.js';
type GenerateOptions = LlmGenerateOptions<string>;
/**
 * `session/new` 建连超时上限（毫秒）：
 * `agy 1.6.1` 冷启动时 `auth.(*Manager).EnsureAuthenticated` 在互斥锁内串行执行
 * `trySilentOAuthStatus`（`oauthSessionAdmittedByPolicy`）、`refreshExperiments` 与 `fetchTier`
 * 三阶段网络请求；当上游 TLS 握手超时时各阶段按 Go 默认 `TLSHandshakeTimeout`（10s）串行耗尽，
 * 冷启动总耗时约 30.3s。默认 `30_000ms` 会抢在冷启动解阻塞前 ~300ms 取消并遗留孤儿会话，
 * 因此放宽至 `60_000ms` 以便完整接住空模型目录并进入 `TRANSPORT` 退避恢复路径。
 */
export declare const DEFAULT_SESSION_OPEN_TIMEOUT_MS = 60000;
export { AGY_ADAPTER_ERROR };
/**
 * 将建连 / 恢复 / 分叉 / 复用选型阶段的瞬态 `AgentLinkError` 映射为 DSH 标准可重试 `LlmError`：
 * - `AGY_REQUEST_TIMEOUT` / `AGY_HANDSHAKE_TIMEOUT` → `TIMEOUT`（在 `dsh-llm-retry` 默认重试集合内）；
 * - `AGY_LINK_CLOSED`（受管子进程异常退出或链路中断）→ `TRANSPORT`（在 `dsh-llm-retry` 默认重试集合内）；
 * - 已被外层 `LlmError` 包装的插件卸载错误（`Antigravity ACP 插件已卸载`）不是 `AgentLinkError`，原样保留不误重试。
 */
export declare function translateTransientLinkError(error: unknown, opLabel: string): LlmError | undefined;
export interface LifecycleLog {
    info(message: string): void;
    warn(message: string, error?: unknown): void;
}
export interface LifecycleAccountRef {
    id: string;
    revision?: number;
    home?: string;
    dir?: string;
}
export interface OpenedSessionPayload {
    configOptions?: readonly SessionConfigOption[] | null;
    modes?: {
        currentModeId?: string;
        availableModes?: readonly {
            id: string;
        }[];
    } | null;
    models?: {
        availableModels?: readonly {
            modelId: string;
            name?: string;
            description?: string;
        }[] | null;
    } | null;
}
export interface SessionLifecycleOptions {
    cwd: string;
    resolveCwd?: (dshSessionId?: string) => string;
    bridge: McpToolBridge;
    catalog: CatalogStore;
    coordinator: SessionCoordinator;
    handlers: AgentLinkHandlers;
    getLink: (handlers: AgentLinkHandlers, signal?: AbortSignal) => Promise<AgentLink>;
    observeLink: (link: AgentLink) => void;
    /**
     * 在建连 / 恢复 / 分叉期间登记当前 `AgentLink` 的在途引用计数（与 `TurnRegistry.isLinkBusy` 对齐），
     * 防止同进程并发的后台请求触发 `retireLink` → `drainRetired` 时误判链路空闲并 SIGTERM 误杀在途主对话。
     */
    retainLink?: (link: AgentLink) => void;
    /** 释放由 `retainLink` 登记的在途引用计数，并在链路归零空闲时触发 `onLinkIdle` 排空已退位进程。 */
    releaseLink?: (link: AgentLink) => void;
    retireLink?: (link: AgentLink) => Promise<boolean | undefined>;
    modelRecoveryCooldownMs?: number;
    /** 上游 `loadCodeAssist` 不可达触发进程退位自愈的最小冷却间隔（毫秒，默认 30s，防断网期间进程重启风暴）。 */
    upstreamUnavailableCooldownMs?: number;
    /** 是否在 `session/new` / `resume` / `fork` 后校验上游已完成 `tools/list` 预载；默认对真实 `AgentLink` 自动开启。 */
    verifyMcpPreload?: boolean;
    resolveAccount?: () => LifecycleAccountRef | undefined;
    onTierObserved?: (tierName: string, account?: LifecycleAccountRef) => void;
    onEphemeralSessionClosed?: (sessionId: string, account?: LifecycleAccountRef) => void;
    log?: LifecycleLog;
}
export interface NewSessionResult {
    link: AgentLink;
    sessionId: string;
    systemViaMeta: boolean;
    configOptions?: readonly SessionConfigOption[];
}
export declare class SessionLifecycleService {
    #private;
    constructor(options: SessionLifecycleOptions);
    /**
     * 针对上游模型目录残缺触发的进程级优雅退位守卫（Issue #15）：
     * - 若同一污染 `link` 已被并发兄弟请求退位，直接返回 `true` 允许本次请求切到新冷启进程重试；
     * - 若短冷却窗内已退位过旧进程且新进程仍缺同一模型，则拒绝循环重启防止进程风暴；
     * - 未注入 `retireLink` 时返回 `false` 保持原行为。
     */
    tryRetireLinkForMissingModel(link: AgentLink, model: string, account: LifecycleAccountRef | undefined): Promise<boolean>;
    clearModelRecoveryCooldown(model: string, account: LifecycleAccountRef | undefined): void;
    /**
     * 针对上游 `loadCodeAssist` 不可达（空模型目录 / BAIC 管理策略 fail-closed）的冷却保护退位守卫：
     * - `agy` 的 `Cache(loadCodeAssistResponse)` 具备 10s→20s→40s 指数负缓存，退位卡在旧负缓存窗内的空闲进程
     *   可让 DSH `dsh-llm-retry` 退避后的下一次冷启立即恢复；
     * - 冷却窗内（默认 30s）不再重复退位，避免持续断网期间陷入反复冷启风暴。
     */
    tryRetireLinkForUpstreamUnavailable(link: AgentLink, account: LifecycleAccountRef | undefined): Promise<boolean>;
    clearUpstreamUnavailableCooldown(account: LifecycleAccountRef | undefined): void;
    observeSessionTier(meta: unknown, account: LifecycleAccountRef | undefined): void;
    closeSessionQuietly(link: AgentLink, sessionId: string | undefined): Promise<void>;
    openNew(bridgeOwner: string, options: GenerateOptions, account: LifecycleAccountRef | undefined, promptTimeoutMs?: number, attempt?: number, avoidLink?: AgentLink, onLinkAcquired?: (link: AgentLink) => void): Promise<NewSessionResult>;
    resume(chatKey: string, bridgeOwner: string, entry: SessionMapEntry, options: GenerateOptions, promptTimeoutMs: number | undefined, account: LifecycleAccountRef | undefined, needsConfigUpdate?: boolean, attempt?: number, avoidLink?: AgentLink, onLinkAcquired?: (link: AgentLink) => void): Promise<LiveSession>;
    fork(chatKey: string, bridgeOwner: string, parentEntry: EvaluatedRecord, options: GenerateOptions, promptTimeoutMs: number | undefined, account: LifecycleAccountRef | undefined, needsConfigUpdate?: boolean, attempt?: number, avoidLink?: AgentLink, onLinkAcquired?: (link: AgentLink) => void): Promise<LiveSession | undefined>;
    /**
     * 为一次性上下文压缩（`purpose === 'compaction'`）分叉只读临时 ACP 会话：
     * - 不挂载 MCP 桥工具（`mcpServers: []`），不写入 `SessionCoordinator` 内存表与 `sessions.json`；
     * - 重新注入 `_meta.antigravity.systemPrompt.append`（`session/fork` 不自动继承父会话 systemPrompt，见 claims #51）；
     * - 上游不支持 `session/fork` 或源会话已不存在（`-32002`）时返回 `undefined` 平滑回退冷重放，不触碰源会话映射。
     */
    forkEphemeral(sourceSessionId: string, options: GenerateOptions, promptTimeoutMs: number | undefined, account: LifecycleAccountRef | undefined, needsConfigUpdate?: boolean, forkMessageId?: string, attempt?: number, avoidLink?: AgentLink, onLinkAcquired?: (link: AgentLink) => void): Promise<NewSessionResult | undefined>;
}
export declare function isModelMissingFromConfigOptions(configOptions: readonly SessionConfigOption[] | null | undefined, model: string): boolean;
/** 判断 `session/new` / `resume` / `fork` 响应是否携带了上游可用模型目录（`configOptions.model` 或 `models.availableModels`）。 */
export declare function hasAvailableModelCatalog(response: OpenedSessionPayload): boolean;
/**
 * 构造 ACP `session/new` / `session/resume` / `session/fork` 的 `_meta`：
 * - 始终携带 `disableBuiltInTools: true`；
 * - 当挂载私有 DSH MCP 桥工具时，同时声明 `_meta.antigravity.eagerMcpServers: ['dsh-tools']`
 *   （适配 `agy 1.5.26+` 默认通过内置 `call_mcp_tool` 懒加载 MCP 工具的变化，
 *   与 `tools/list` 上的 `antigravity/alwaysLoad` 构成双保险；`agy 1.5.25` 实测兼容忽略该字段）；
 * - 仅显式 one-shot `options.system` 追加 `systemPrompt.append`。
 */
export declare function buildSessionMeta(options?: {
    hasBridgeTools?: boolean;
    systemAppend?: string;
    forkMessageId?: string;
}): Record<string, unknown>;
/** 提取 `agy 1.5.25+` `session/new` 响应中 `_meta.antigravity.tier.name` 套餐名。 */
export declare function extractAntigravityTierName(meta: unknown): string | undefined;
