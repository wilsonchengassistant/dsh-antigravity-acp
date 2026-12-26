/**
 * Antigravity 内置 OTel `http/json` `/v1/traces` 轻量接收与解析模块。
 *
 * `agy 1.5.25+` 内置 `language_server/otel` Exporter，在启用
 * `ANTIGRAVITY_OTEL_ENABLED=true` 且指向本机 loopback OTLP `http/json` 端点时，
 * 每次模型调用都会通过 `/v1/traces` 批量上报 `event.name="antigravity.gen_ai.usage"` span，
 * 包含完整的六桶 token 明细（`input_tokens` / `cache_read` / `cache_creation` / `output_tokens` /
 * `thinking_output_tokens`）与会话/回合关联键（`gen_ai.conversation.id` / `antigravity.execution_id` /
 * `antigravity.generator.index`）。
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
export declare const OTEL_TRACES_PATH = "/v1/traces";
export declare const OTEL_AUTH_HEADER = "x-agy-otel-token";
export declare const OTEL_MAX_BODY_BYTES: number;
export declare const OTEL_BODY_TIMEOUT_MS = 10000;
export interface OtelBridgeConfig {
    /** Loopback OTLP 根地址（如 `http://127.0.0.1:12345`，不含 `/v1/traces`）。 */
    readonly endpoint: string;
    /** 经 `ANTIGRAVITY_OTEL_EXPORTER_OTLP_HEADERS` 下发的随机鉴权令牌。 */
    readonly token: string;
}
export interface OtelUsageSample {
    /** `gen_ai.conversation.id`（即 ACP `sessionId`）。 */
    readonly sessionId: string;
    /** `antigravity.execution_id`（单次 `session/prompt` 回合唯一标识）。 */
    readonly executionId?: string;
    /** `antigravity.generator.index`（回合内第几次模型调用，从 0 起）。 */
    readonly generatorIndex?: number;
    /** `gen_ai.response.id`（单次模型响应唯一 ID，用于去重）。 */
    readonly responseId?: string;
    readonly inputTokens: number;
    readonly cacheReadTokens: number;
    readonly cacheWriteTokens: number;
    readonly outputTokens: number;
    readonly reasoningTokens?: number;
    /** Span 起始时间戳（毫秒），用于跨回合晚到 span 隔离。 */
    readonly startTimeMs?: number;
}
export type OtelBodyReadResult = {
    readonly ok: true;
    readonly body: Buffer;
} | {
    readonly ok: false;
    readonly status: 408 | 413;
} | {
    readonly ok: false;
    readonly status: 400;
    readonly reason: 'invalid_gzip' | 'stream_error';
};
export declare function buildOtelSubprocessEnv(config: OtelBridgeConfig): Record<string, string>;
export declare function matchesOtelToken(header: string | string[] | undefined, token: string): boolean;
/** 异步解压 OTel gzip 负载并强制输出字节上限，避免阻塞事件循环与 gzip 炸弹内存放大。 */
export declare function gunzipOtelBody(compressed: Buffer, maxBytes?: number): Promise<Buffer>;
/**
 * 流式读取 `/v1/traces` POST 请求体并在需要时异步解压 gzip：
 * - 原始输入与解压后输出均严格受 `maxBytes` 上限约束（超限返回 `413`）；
 * - 慢速或挂起请求体在 `timeoutMs` 后自动超时返回 `408`（定时器调用 `.unref?.()` 不阻塞进程退出）；
 * - 不使用阻塞主线程的 `gunzipSync`。
 */
export declare function readOtelTracesBody(req: IncomingMessage, maxBytes?: number, timeoutMs?: number): Promise<OtelBodyReadResult>;
export interface HandleOtelTracesOptions {
    readonly token: string;
    readonly unauthorizedMessage: string;
    readonly maxBytes?: number;
    readonly timeoutMs?: number;
    readonly listeners: ReadonlySet<(sample: OtelUsageSample) => void>;
    readonly onError?: (context: string, error: unknown) => void;
}
/** 处理 `/v1/traces` HTTP 请求（鉴权、限流/超时流式读取、异步解压与用量样本分发）。 */
export declare function handleOtelTracesRequest(req: IncomingMessage, res: ServerResponse, options: HandleOtelTracesOptions): Promise<void>;
export declare function parseOtlpTracesPayload(payload: unknown): OtelUsageSample[];
