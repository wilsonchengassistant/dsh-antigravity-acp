import type { ToolSchema } from '@deepseek-ai/dsh-llm';
import type { BridgeParkedCall, BridgeToolResult, McpCallToolResult, McpToolDefinition, ScopeBridgeDiagnostic, ToolsListedDiagnostic } from './mcp-types.js';
import type { ExposedToolsPlan } from './tool-args.js';
export declare const DEFAULT_SCOPE_OWNER = "__default__";
export type ToolListNotifier = (notification: {
    method: 'notifications/tools/list_changed';
}) => Promise<void>;
export interface PendingEntry {
    owner: string;
    call: BridgeParkedCall;
    settle: (result: McpCallToolResult) => void;
    sendNotification?: ToolListNotifier;
}
export interface BridgeScope {
    readonly owner: string;
    token: string;
    generation: number;
    valid: boolean;
    tools: readonly ToolSchema[];
    exposedPlan: ExposedToolsPlan;
    toolsFingerprint: string;
    toolsVersion: number;
    lastListedVersion: number | undefined;
    lastNotifiedVersion: number | undefined;
    httpRequests: number;
    lastHttpStatus: number | undefined;
    lastHttpMethod: string | undefined;
    readonly sessionIds: Set<string>;
    readonly pending: Map<string, PendingEntry>;
    readonly listeners: Set<(call: BridgeParkedCall) => void>;
}
export declare const EMPTY_PLAN: ExposedToolsPlan;
export interface BridgeScopeManagerOptions {
    defaultToken?: string;
    onToolsListed?: (diag: ToolsListedDiagnostic) => void;
    onError?: (context: string, error: unknown) => void;
}
export declare class BridgeScopeManager {
    #private;
    constructor(options?: BridgeScopeManagerOptions);
    get closed(): boolean;
    markClosed(): void;
    getOrCreateScope(owner: string, initialToken?: string): BridgeScope;
    hasScope(owner: string): boolean;
    /** 检查当前有效作用域是否已完成最新工具目录的 `tools/list` 拉取。 */
    hasListedCurrentTools(owner?: string): boolean;
    /** 记录作用域侧 HTTP 请求观测结果，供预载就绪门禁与异常诊断使用。 */
    recordScopeHttp(scope: BridgeScope, method: string | undefined, status: number): void;
    scopeDiagnostics(owner?: string): ScopeBridgeDiagnostic | undefined;
    tokenFor(owner?: string): string;
    onParked(owner: string, listener: (call: BridgeParkedCall) => void): () => void;
    registerTools(tools: readonly ToolSchema[], owner?: string): void;
    exposedToolSchemas(owner?: string): readonly ToolSchema[];
    exposedToolNames(owner?: string): string[];
    exposedToolsPlan(owner?: string): ExposedToolsPlan;
    /** 为新 ACP 会话准备隔离作用域：轮换该 owner 的 token 与代次，绝不影响其他并发对话。 */
    beginRound(tools: readonly ToolSchema[], owner?: string): void;
    /** 复用已有 ACP 会话：仅刷新该作用域的工具目录，保留 token 与既有会话 ID。 */
    activateRound(tools: readonly ToolSchema[], owner: string): boolean;
    /** 作废指定作用域的凭证、挂起调用与会话 ID（不触碰其他对话）。 */
    invalidateScope(owner: string, reason: string): void;
    /** 彻底释放指定对话作用域。 */
    releaseOwner(owner: string): void;
    /** 关闭桥时集中失活所有作用域并清空会话 ID。 */
    clearAllForClose(): void;
    resolveScopeByAuth(header: string | string[] | undefined): BridgeScope | undefined;
    hasPending(callId: string): boolean;
    deliverResults(results: readonly BridgeToolResult[]): Promise<void>;
    cancelPending(reason: string, owner?: string): number;
    listToolsForScope(scope: BridgeScope, generation: number): McpToolDefinition[];
    parkCall(scope: BridgeScope, name: string, args: Record<string, unknown> | undefined, generation: number, sendNotification?: ToolListNotifier, signal?: AbortSignal): Promise<McpCallToolResult>;
}
