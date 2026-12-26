/**
 * 全仓唯一权威错误码注册表与 DSH `LlmError` 边界转换器。
 *
 * - link / bridge / adapter / turn / routing 各层均从此文件导入并重导出，杜绝双轨分裂；
 * - `toLlmError()` 确保越过 `LlmAdapter` 边界的 `AgentLinkError` / 内部错误经 `LlmError.fromFailure`
 *   无损保留 `code` 与 `cause`，不被 DSH `normalizeLlmFailure` 抹平为 `'UNKNOWN'`。
 */
import { LlmError } from '@deepseek-ai/dsh-llm';
/** 协议层错误码（`AgentLink` 抛出）。 */
export declare const AGY_LINK_ERROR: {
    /** 子进程启动失败或 stdio 形状不符合预期。 */
    readonly LAUNCH_FAILED: "AGY_LAUNCH_FAILED";
    /** initialize 握手超时。 */
    readonly HANDSHAKE_TIMEOUT: "AGY_HANDSHAKE_TIMEOUT";
    /** 普通请求等待响应超时。 */
    readonly REQUEST_TIMEOUT: "AGY_REQUEST_TIMEOUT";
    /** 链接已关闭后再发起请求，或链接对端断开。 */
    readonly LINK_CLOSED: "AGY_LINK_CLOSED";
    /** 收到无法路由/结构非法的消息。 */
    readonly PROTOCOL_VIOLATION: "AGY_PROTOCOL_VIOLATION";
    /** 对端以 JSON-RPC error 显式拒绝。 */
    readonly AGENT_REFUSED: "AGY_AGENT_REFUSED";
    /** 未完成 initialize 就调用会话方法。 */
    readonly NOT_INITIALIZED: "AGY_NOT_INITIALIZED";
    readonly INCOMPATIBLE_PROTOCOL: "AGY_INCOMPATIBLE_PROTOCOL";
    readonly UNSUPPORTED_CAPABILITY: "AGY_UNSUPPORTED_CAPABILITY";
};
export type AgyLinkErrorCode = (typeof AGY_LINK_ERROR)[keyof typeof AGY_LINK_ERROR];
/** 私有 loopback MCP 桥错误码。 */
export declare const AGY_BRIDGE_ERROR: {
    readonly NOT_LISTENING: "AGY_BRIDGE_NOT_LISTENING";
    readonly UNAUTHORIZED: "AGY_BRIDGE_UNAUTHORIZED";
    readonly UNKNOWN_TOOL: "AGY_BRIDGE_UNKNOWN_TOOL";
    readonly CLOSED: "AGY_BRIDGE_CLOSED";
    readonly UNKNOWN_SESSION: "AGY_BRIDGE_UNKNOWN_SESSION";
    readonly INVALID_ARGUMENTS: "AGY_BRIDGE_INVALID_ARGUMENTS";
};
export type AgyBridgeErrorCode = (typeof AGY_BRIDGE_ERROR)[keyof typeof AGY_BRIDGE_ERROR];
/** 会话适配层错误码。 */
export declare const AGY_ADAPTER_ERROR: {
    readonly SESSION_UNRECOVERABLE: "AGY_SESSION_UNRECOVERABLE";
    readonly MCP_PRELOAD_FAILED: "AGY_MCP_PRELOAD_FAILED";
    /** 与 DSH `@deepseek-ai/dsh-llm` 标准 `TRANSPORT` 码对齐（在默认重试集合内，供 `dsh-llm-retry` 指数退避重试）。 */
    readonly TRANSPORT: "TRANSPORT";
    /** 与 DSH `@deepseek-ai/dsh-llm` 标准 `TIMEOUT` 码对齐（在默认重试集合内，供 `dsh-llm-retry` 指数退避重试）。 */
    readonly TIMEOUT: "TIMEOUT";
};
export type AgyAdapterErrorCode = (typeof AGY_ADAPTER_ERROR)[keyof typeof AGY_ADAPTER_ERROR];
/** 单回合执行与上游伪正文通告错误码。 */
export declare const AGY_TURN_ERROR: {
    readonly NATIVE_ACTIVITY_REFUSED: "AGY_NATIVE_ACTIVITY_REFUSED";
    /** 与 DSH `@deepseek-ai/dsh-llm` 内置 `ABORTED` 故障码对齐。 */
    readonly ABORTED: "ABORTED";
    readonly REFUSED: "AGY_AGENT_REFUSED";
    readonly NO_PENDING_TOOL_CALL: "AGY_NO_PENDING_TOOL_CALL";
    readonly EMPTY_RESPONSE: "AGY_EMPTY_RESPONSE";
    readonly UPSTREAM_ERROR_NOTICE: "AGY_UPSTREAM_ERROR_NOTICE";
    /** 与 DSH `@deepseek-ai/dsh-llm` 的 `QUOTA_EXCEEDED_CODE` 对齐（不在默认重试集合中，且立即触发 `agent/error` disarm `/goal`）。 */
    readonly QUOTA: "QUOTA";
};
export type AgyTurnErrorCode = (typeof AGY_TURN_ERROR)[keyof typeof AGY_TURN_ERROR];
export declare const AGY_TURN_UNEXPECTED = "AGY_UNEXPECTED";
/** 模型与思考档位路由错误码。 */
export declare const AGY_ROUTING_ERROR: {
    readonly NO_MODEL_SELECTOR: "AGY_NO_MODEL_SELECTOR";
    readonly MODEL_SELECTION_MISMATCH: "AGY_MODEL_SELECTION_MISMATCH";
    readonly EFFORT_UNSUPPORTED: "AGY_EFFORT_UNSUPPORTED";
};
export type AgyRoutingErrorCode = (typeof AGY_ROUTING_ERROR)[keyof typeof AGY_ROUTING_ERROR];
export declare class AgyError<TCode extends string = string> extends Error {
    readonly code: TCode;
    constructor(code: TCode, message: string, options?: ErrorOptions);
}
export declare class BridgeError extends AgyError<AgyBridgeErrorCode> {
    constructor(code: AgyBridgeErrorCode, message: string, options?: ErrorOptions);
}
export declare function readErrorCode(error: unknown): string | undefined;
/**
 * 将越过 `LlmAdapter` 边界的任意错误规整为 DSH `LlmError`：
 * - 已是 `LlmError` 时原样返回；
 * - 携带机器码（如 `AgentLinkError.code`、`AgyError.code`）时通过 `LlmError.fromFailure`
 *   保留其 `code` 与 `cause`，防止 DSH `normalizeLlmFailure` 将其降级为 `'UNKNOWN'`。
 */
export declare function toLlmError(error: unknown, fallbackCode?: string): LlmError;
