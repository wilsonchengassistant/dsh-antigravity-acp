import type { McpServer as AcpMcpServer } from '@agentclientprotocol/sdk';
import type { ToolSchema } from '@deepseek-ai/dsh-llm';
import type { BridgeParkedCall, BridgeToolResult, McpCallToolResult, McpToolBridgeOptions, ScopeBridgeDiagnostic, ToolsListedDiagnostic } from './mcp-types.js';
import { AGY_BRIDGE_ERROR, BRIDGE_AUTH_HEADER, BRIDGE_MCP_SERVER_NAME, BRIDGE_SESSION_HEADER, matchesBridgeToken } from './mcp-types.js';
import type { OtelBridgeConfig, OtelUsageSample } from './otel-receiver.js';
import type { ExposedToolsPlan } from './tool-args.js';
export type { BridgeParkedCall, BridgeToolResult, McpCallToolResult, McpToolBridgeOptions, OtelBridgeConfig, OtelUsageSample, ScopeBridgeDiagnostic, ToolsListedDiagnostic, };
export { AGY_BRIDGE_ERROR, BRIDGE_AUTH_HEADER, BRIDGE_MCP_SERVER_NAME, BRIDGE_SESSION_HEADER, matchesBridgeToken };
export declare class McpToolBridge implements AsyncDisposable {
    #private;
    constructor(options?: McpToolBridgeOptions);
    get url(): string | undefined;
    get listening(): boolean;
    get requestTimeout(): number | undefined;
    get otelConfig(): OtelBridgeConfig | undefined;
    /** 订阅通过 `/v1/traces` 接收到的 `antigravity.gen_ai.usage` 实时用量样本；返回退订函数。 */
    onOtelUsage(listener: (sample: OtelUsageSample) => void): () => void;
    tokenFor(owner?: string): string;
    /** 订阅指定对话作用域的 park 事件；返回退订函数。 */
    onParked(ownerOrListener: string | ((call: BridgeParkedCall) => void), maybeListener?: (call: BridgeParkedCall) => void): () => void;
    publishTools(tools: readonly ToolSchema[], owner?: string): void;
    /** 暴露给 `agy` 的实际 MCP 工具清单（溢出时含合成路由工具 `dsh_call_tool`），供权限识别放行使用。 */
    exposedToolSchemas(owner?: string): readonly ToolSchema[];
    exposedToolNames(owner?: string): string[];
    exposedToolsPlan(owner?: string): ExposedToolsPlan;
    hasScope(owner: string): boolean;
    /** 检查指定作用域当前工具目录是否已被上游 MCP 客户端成功拉取（`tools/list`）。 */
    hasListedCurrentTools(owner?: string): boolean;
    /** 返回指定作用域的桥接连接与 HTTP 观测快照（供预载未就绪告警排障）。 */
    scopeDiagnostics(owner?: string): ScopeBridgeDiagnostic | undefined;
    /** 为新 ACP 会话准备隔离作用域：轮换该 owner 的 token 与代次，绝不影响其他并发对话。 */
    beginRound(tools: readonly ToolSchema[], owner?: string): void;
    /** 复用已有 ACP 会话：仅刷新该作用域的工具目录，保留 token 与既有会话 ID。 */
    activateRound(tools: readonly ToolSchema[], owner: string): boolean;
    /** 作废指定作用域的凭证、挂起调用与会话 ID（不触碰其他对话）。 */
    invalidateScope(owner: string, reason: string): void;
    /** 彻底释放指定对话作用域。 */
    releaseScope(owner: string): void;
    acpRegistration(owner?: string): AcpMcpServer[];
    hasPending(callId: string): boolean;
    deliverResults(results: readonly BridgeToolResult[]): Promise<void>;
    resetPending(reason: string, owner?: string): void;
    start(): Promise<void>;
    close(): Promise<void>;
    [Symbol.asyncDispose](): Promise<void>;
}
