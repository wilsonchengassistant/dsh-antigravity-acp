import type { GenerateOptions as LlmGenerateOptions, LlmModelInfo, LlmProviderInfo, LlmResolvedModelInfo, PreparedAdapterCall, StreamChunk } from '@deepseek-ai/dsh-llm';
import { LlmAdapter } from '@deepseek-ai/dsh-llm';
import type { OtelBridgeConfig } from '../bridge/mcp-bridge.js';
import type { AgentLink, AgentLinkHandlers } from '../protocol/agent-link.js';
import type { QuotaAllowance, QuotaProbeOptions } from '../shared/model-groups.js';
import type { CatalogStore } from './catalog-store.js';
import { classifyTurnOutcome } from './round-orchestrator.js';
import type { LifecycleAccountRef, LifecycleLog } from './session-lifecycle.js';
import { AGY_ADAPTER_ERROR, buildSessionMeta, extractAntigravityTierName } from './session-lifecycle.js';
import type { SessionStore } from './session-store.js';
import type { ImageReader } from './transcript.js';
type GenerateOptions = LlmGenerateOptions<string>;
export declare const AGY_PROVIDER_ID = "antigravity-acp";
export { AGY_ADAPTER_ERROR, buildSessionMeta, classifyTurnOutcome, extractAntigravityTierName };
export type AdapterLog = LifecycleLog;
export type AdapterAccountRef = LifecycleAccountRef;
export interface AntigravityAdapterOptions {
    catalog: CatalogStore;
    getLink: (handlers: AgentLinkHandlers, signal?: AbortSignal) => Promise<AgentLink>;
    recycleLink: (link: AgentLink) => Promise<void>;
    /** 优雅退位指定污染链路（不中断同进程其它在途并发对话），下一次 `getLink` 冷启新进程。 */
    retireLink?: (link: AgentLink) => Promise<boolean | undefined> | Promise<void>;
    /** 同一 `(account, model)` 触发进程退位自愈的最小冷却间隔（毫秒，默认 60s，防真下线模型死循环重启）。 */
    modelRecoveryCooldownMs?: number;
    /** 上游 `loadCodeAssist` 不可达触发进程退位自愈的最小冷却间隔（毫秒，默认 30s，防断网期间进程重启风暴）。 */
    upstreamUnavailableCooldownMs?: number;
    /** 是否在 `session/new` / `resume` / `fork` 后校验 MCP 桥已收到 `tools/list`；默认对真实 `AgentLink` 开启。 */
    verifyMcpPreload?: boolean;
    resolveAccount?: () => AdapterAccountRef;
    /**
     * 额度交叉校验：回合以 429 或额度耗尽通告收尾时强制探测一次所选模型是否还有额度。
     * 返回 `remaining` 时改按 DSH 标准 `RATE_LIMIT` 结束本轮（默认重试集合内）。
     */
    probeQuotaAllowance?: (model: string | undefined, account?: AdapterAccountRef, signal?: AbortSignal, options?: QuotaProbeOptions) => Promise<QuotaAllowance>;
    /** 查询指定 DSH 会话是否为分叉/种子会话（`session.header.isSeeded === true`），用于首轮允许平滑 `reset-fresh`。 */
    isSeededSession?: (dshSessionId: string) => boolean;
    /** 查询分叉/种子会话的父会话 ID（`session.header.parentSession`），用于首轮尝试标准 ACP `session/fork` 免冷重放。 */
    resolveParentSessionId?: (dshSessionId: string) => string | undefined;
    /** 动态解析指定 DSH 会话当前权威工作区目录（`workingDirectory.get(session) ?? session.header.cwd`），避免误用宿主 `process.cwd()`（Issue #29）。 */
    resolveSessionCwd?: (dshSessionId: string | undefined) => string | undefined;
    /** 一次性辅助会话（`purpose !== undefined`）关闭后的磁盘清理回调（异步执行 `agy conversations clean --yes <id>`）。 */
    onEphemeralSessionClosed?: (sessionId: string, account?: AdapterAccountRef) => void;
    /** 从 `session/new` 响应的 `_meta.antigravity.tier.name` 观察到当前账号订阅套餐名时的回调。 */
    onTierObserved?: (tierName: string, account?: AdapterAccountRef) => void;
    onLinkIdle?: (link: AgentLink) => void;
    sessionStore?: SessionStore;
    cwd?: string;
    readSettings: () => {
        resumeSessions?: boolean;
        cancelGraceMs?: number;
        idleRecycleMs?: number;
        promptTimeoutMs?: number;
        bridgeParkSettleMs?: number;
        enableNativeImageGeneration?: boolean;
    };
    readImage?: ImageReader;
    canReadImages?: () => boolean;
    log?: AdapterLog;
}
export declare class AntigravityAcpAdapter extends LlmAdapter implements AsyncDisposable {
    #private;
    constructor(options: AntigravityAdapterOptions);
    get busy(): boolean;
    /** 确保本地 loopback 桥已监听并返回 OTel `/v1/traces` 接收配置（供启动 `agy acp` 注入环境变量）。 */
    ensureOtelConfig(): Promise<OtelBridgeConfig | undefined>;
    /** 指定 `AgentLink` 上是否仍有活跃流、挂起工具续轮或未确认取消。 */
    isLinkBusy(link: AgentLink): boolean;
    providerInfo(provider: string): LlmProviderInfo;
    listModels(provider: string): Promise<readonly LlmModelInfo[]>;
    resolveModel(provider: string, model: string, signal?: AbortSignal): Promise<LlmResolvedModelInfo>;
    prepareCall(provider: string, model: string, signal?: AbortSignal): Promise<PreparedAdapterCall>;
    /** 热更新 `idleRecycleMs` 时重排空闲回收计时器。 */
    refreshIdleTimer(): void;
    /** 显式拉取 ACP 模型目录（不发任何聊天 prompt）。 */
    discoverModels(signal?: AbortSignal): Promise<readonly LlmModelInfo[]>;
    /**
     * 宿主卸载内存活会话（如 `session/disposed`：进程关闭/重启或 live → cold 切换）时调用。
     *
     * 默认仅清理内存句柄、MCP 作用域并关闭 ACP 进程侧活跃会话，保留磁盘持久化映射以便
     * 重新打开或重启后通过 `session/resume` 接回；仅当显式传入 `deletePersisted: true` 时才删磁盘映射。
     */
    releaseConversation(dshSessionId: string, options?: {
        deletePersisted?: boolean;
    }): void;
    stream(options: GenerateOptions): AsyncIterable<StreamChunk>;
    dispose(): Promise<void>;
    [Symbol.asyncDispose](): Promise<void>;
}
