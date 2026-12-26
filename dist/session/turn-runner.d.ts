/**
 * 单个 ACP prompt 回合状态机：显式 `TurnPhase` 生命周期、session/update → DSH StreamChunk、
 * MCP 工具 park 聚合、权限路由、用量对账与上游错误通告拦截。
 */
import type { ContentBlock, PromptResponse, RequestPermissionRequest, RequestPermissionResponse, SessionConfigOption, SessionNotification } from '@agentclientprotocol/sdk';
import type { StreamChunk, TokenUsage } from '@deepseek-ai/dsh-llm';
import type { BridgeParkedCall, BridgeToolResult, McpToolBridge, OtelUsageSample } from '../bridge/mcp-bridge.js';
import type { AgentLink } from '../protocol/agent-link.js';
import type { QuotaAllowance, QuotaProbeOptions } from '../shared/model-groups.js';
import type { AutoReviewDiagnostic, NativeImageGenerationMatch, PermissionDiagnostic } from './permission.js';
import type { TurnUsageAccountingOptions } from './usage-accounting.js';
export { AGY_TURN_ERROR, AGY_TURN_UNEXPECTED, classifyUpstreamErrorNotice, describeUpstreamErrorNotice, isModelNotFoundErrorText, } from './upstream-errors.js';
/** 显式回合阶段状态机，取代散落的布尔标志组合。 */
export type TurnPhase = 'idle' | 'streaming' | 'awaiting-tools' | 'settled' | 'terminated';
export type PromptContent = ContentBlock[];
/** 一次被拒的非预期原生活动。`toolName` 只在能安全识别出程序化工具名时给出。 */
export interface NativeRefusalInfo {
    kind: 'permission' | 'request';
    detail: string;
    count: number;
    toolName?: string;
}
export interface PromptTurnOptions {
    link: AgentLink;
    bridge: McpToolBridge;
    /** MCP 桥作用域键（并发多对话隔离）。 */
    bridgeOwner: string;
    promptTimeoutMs: number;
    parkSettleMs: number;
    oneShot?: boolean;
    /** 当前账号允许的 `brain` 根目录（Issue #13 落盘图片只读白名单锁死用）。 */
    allowedBrainRoots?: readonly string[];
    /** 是否允许当前回合调用 `agy` 原生 `generate_image`（Nano Banana）生图（Issue #25）。 */
    enableNativeImageGeneration?: boolean;
    /** 当前 DSH 会话工作区目录（用于约束 `generate_image` 的 `ImagePaths` 参考图边界）。 */
    workspaceCwd?: string;
    /** 动态解析当前会话工作区目录（覆盖单回合工具续轮中途通过 `enter_worktree` 等切换目录的场景，Issue #29）。 */
    resolveWorkspaceCwd?: () => string | undefined;
    usage?: TurnUsageAccountingOptions;
    onConfigOptions?(options: readonly SessionConfigOption[]): void;
    onUsageUpdate?(size: number | undefined, used: number | undefined): void;
    onTerminate(reason: string, info?: {
        clean?: boolean;
        aborted?: boolean;
        resourceNotFound?: boolean;
    }): void;
    onPromptSettled?(turn: PromptTurn, response?: PromptResponse): void;
    /**
     * 额度交叉校验：回合以 429 或额度耗尽通告收尾时，强制探测一次所选模型是否还有额度。
     * 返回 `remaining` 则改按 `RATE_LIMIT`（DSH 默认重试集合内的标准码）结束本轮，由重试策略退避重发。
     */
    probeQuotaAllowance?: (signal?: AbortSignal, options?: QuotaProbeOptions) => Promise<QuotaAllowance>;
    onNativeRefusal?(info: NativeRefusalInfo): void;
    onNativeAutoApproved?(info: {
        toolCallId?: string;
        toolName?: string;
        autoReview: AutoReviewDiagnostic;
    }): void;
    onPermissionDiagnostic?(diagnostic: PermissionDiagnostic): void;
    onBridgePermission?(tool: string): void;
    onOffloadedMediaPermission?(mediaPath: string): void;
    onNativeImageGenerationPermission?(info: NativeImageGenerationMatch): void;
    onArgumentIssues?(info: {
        tool: string;
        missing: string[];
        unknown: string[];
        unknownCount: number;
    }): void;
}
export declare class PromptTurn {
    #private;
    readonly sessionId: string;
    readonly bridgeOwner: string;
    constructor(sessionId: string, options: PromptTurnOptions);
    get phase(): TurnPhase;
    get promptSettled(): boolean;
    get promptStarted(): boolean;
    get roundEnded(): boolean;
    get terminated(): boolean;
    get lastMessageId(): string | undefined;
    get parkedCalls(): readonly BridgeParkedCall[];
    get hasDeferredEvents(): boolean;
    get awaitingToolResults(): boolean;
    noteOtelUsage(sample: OtelUsageSample): boolean;
    handleSessionUpdate(notification: SessionNotification): void;
    handleRequestPermission(request: RequestPermissionRequest): RequestPermissionResponse;
    handleUnexpectedNativeRequest(method: string): void;
    handleParkedCall(call: BridgeParkedCall): void;
    startPrompt(prompt: PromptContent, signal?: AbortSignal): void;
    resume(signal?: AbortSignal): void;
    deliverToolResults(results: readonly BridgeToolResult[]): Promise<void>;
    abort(reason: string): void;
    /** 额度交叉校验进行中（此时 `promptSettled` 已为真，但回合还没有收尾）。 */
    get quotaProbePending(): boolean;
    nextChunk(): Promise<StreamChunk | undefined>;
    settled(): Promise<void>;
    dispose(): void;
    finishRound(usage?: TokenUsage, terminating?: boolean): void;
    closeOpenBlock(): void;
}
