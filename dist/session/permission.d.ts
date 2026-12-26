/**
 * ACP 权限请求识别（私有 MCP 桥放行）与固定词表脱敏诊断。
 * Issue #13 落盘图片路径守卫已拆分至 `./media-path-guard.ts` 并在此统一重导出。
 */
import type { RequestPermissionRequest } from '@agentclientprotocol/sdk';
import type { ToolSchema } from '@deepseek-ai/dsh-llm';
export { hasUnsafePathSyntax, matchNativeImageGeneration, matchOffloadedMediaRead, type NativeImageGenerationMatch, stripFileScheme, } from './media-path-guard.js';
export declare function parsePermissionHandoff(request: RequestPermissionRequest, context: {
    sessionId: string;
    serverName: string;
    tools: readonly ToolSchema[];
}): {
    name: string;
    arguments: string;
} | undefined;
/** 对齐 `agy 1.5.30` `messages.AutoReviewTrigger` 真实 wire 结构体（`{ type, detail? }`）。 */
export interface AutoReviewTriggerDiagnostic {
    readonly type: string;
    readonly detail?: string;
}
/** 对齐 `agy 1.5.30` `messages.AutoReview` 真实 wire 结构体（`{ decision, mode, trigger? }`）。 */
export interface AutoReviewDiagnostic {
    readonly decision?: string;
    readonly mode?: string;
    readonly trigger?: AutoReviewTriggerDiagnostic;
}
/**
 * 提取 `agy 1.5.25+` 在 `tool_call` / `session/request_permission` 上附带的
 * `_meta.antigravity.autoReview` 元数据（只保留固定枚举与脱敏短字段，不泄露用户输入）。
 */
export declare function extractAutoReviewMeta(meta: unknown): AutoReviewDiagnostic | undefined;
/** 判断 ACP `tool_call` 通知是否属于私有 DSH MCP 桥工具。 */
export declare function isBridgeMcpToolCallUpdate(update: unknown, serverName: string): boolean;
export declare function describePermissionRequest(request: RequestPermissionRequest, context: {
    sessionId: string;
    serverName: string;
    toolNames: readonly string[];
}): {
    inputShape: string;
    options: ("allow_once" | "allow_always" | "reject_once" | "reject_always")[];
    autoReview?: AutoReviewDiagnostic | undefined;
    sessionMatches: boolean;
    programmaticName: string;
    kind: string;
    titlePresent: boolean;
    metaPresent: boolean;
};
export type PermissionDiagnostic = ReturnType<typeof describePermissionRequest>;
