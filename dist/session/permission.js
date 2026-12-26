import { isRecord } from '../core/guards.js';
export { hasUnsafePathSyntax, matchNativeImageGeneration, matchOffloadedMediaRead, stripFileScheme, } from './media-path-guard.js';
const TOOL_KINDS = new Set([
    'read',
    'edit',
    'delete',
    'move',
    'search',
    'execute',
    'think',
    'fetch',
    'switch_mode',
    'other',
]);
const OPTION_KINDS = ['allow_once', 'allow_always', 'reject_once', 'reject_always'];
const SCOPED_HASH_PREFIX_RE = /^[0-9a-f]{8}_(.+)$/i;
/**
 * 匹配 `agy 1.5+` 暴露给模型的私有 MCP 桥工具名：
 * - `mcp_<serverName>_<tool>`（单会话默认）
 * - `mcp_<serverName>_<8位hex>_<tool>`（多会话隔离哈希后缀）
 */
function matchBridgePrefixedTool(candidate, serverName, tools) {
    const prefix = `mcp_${serverName}_`;
    if (!candidate.startsWith(prefix))
        return undefined;
    const rest = candidate.slice(prefix.length);
    const direct = tools.find((item) => item.name === rest);
    if (direct)
        return direct;
    const hashed = SCOPED_HASH_PREFIX_RE.exec(rest);
    if (!hashed)
        return undefined;
    return tools.find((item) => item.name === hashed[1]);
}
function matchBridgeTitle(title, serverName, tools) {
    if (!title?.startsWith('Run '))
        return undefined;
    return matchBridgePrefixedTool(title.slice(4), serverName, tools);
}
export function parsePermissionHandoff(request, context) {
    if (request.sessionId !== context.sessionId || !request.toolCall.toolCallId)
        return undefined;
    const input = isRecord(request.toolCall.rawInput) ? request.toolCall.rawInput : {};
    const name = request.toolCall.name;
    const matched = name != null
        ? matchBridgePrefixedTool(name, context.serverName, context.tools)
        : matchBridgeTitle(request.toolCall.title, context.serverName, context.tools);
    if (!matched)
        return undefined;
    return { name: matched.name, arguments: JSON.stringify(input) };
}
function shape(value) {
    if (value === null || value === undefined)
        return 'absent';
    if (Array.isArray(value))
        return 'array';
    return typeof value;
}
/**
 * 提取 `agy 1.5.25+` 在 `tool_call` / `session/request_permission` 上附带的
 * `_meta.antigravity.autoReview` 元数据（只保留固定枚举与脱敏短字段，不泄露用户输入）。
 */
export function extractAutoReviewMeta(meta) {
    const agy = isRecord(meta) && isRecord(meta.antigravity) ? meta.antigravity : undefined;
    const review = isRecord(agy?.autoReview) ? agy.autoReview : undefined;
    if (!review)
        return undefined;
    const decision = typeof review.decision === 'string' && review.decision.trim() ? review.decision.trim().slice(0, 64) : undefined;
    const mode = typeof review.mode === 'string' && review.mode.trim() ? review.mode.trim().slice(0, 64) : undefined;
    let trigger;
    if (isRecord(review.trigger) && typeof review.trigger.type === 'string' && review.trigger.type.trim()) {
        const type = review.trigger.type.trim().slice(0, 64);
        const detail = typeof review.trigger.detail === 'string' && review.trigger.detail.trim()
            ? review.trigger.detail.trim().slice(0, 80)
            : undefined;
        trigger = detail === undefined ? { type } : { type, detail };
    }
    if (decision === undefined && mode === undefined && trigger === undefined)
        return undefined;
    return {
        ...(decision === undefined ? {} : { decision }),
        ...(mode === undefined ? {} : { mode }),
        ...(trigger === undefined ? {} : { trigger }),
    };
}
/** 判断 ACP `tool_call` 通知是否属于私有 DSH MCP 桥工具。 */
export function isBridgeMcpToolCallUpdate(update, serverName) {
    if (!isRecord(update))
        return false;
    const name = typeof update.name === 'string' ? update.name : undefined;
    if (name?.startsWith(`mcp_${serverName}_`))
        return true;
    const title = typeof update.title === 'string' ? update.title : undefined;
    if (title?.startsWith(`Run mcp_${serverName}_`))
        return true;
    return false;
}
export function describePermissionRequest(request, context) {
    const call = request.toolCall;
    const autoReview = extractAutoReviewMeta(call._meta) ?? extractAutoReviewMeta(request._meta);
    const bridgePrefixed = typeof call.name === 'string' && call.name.startsWith(`mcp_${context.serverName}_`);
    return {
        sessionMatches: request.sessionId === context.sessionId,
        programmaticName: bridgePrefixed ? 'bridge-mcp' : call.name == null ? 'absent' : 'other',
        kind: call.kind == null ? 'absent' : TOOL_KINDS.has(call.kind) ? call.kind : 'unrecognized',
        titlePresent: typeof call.title === 'string',
        metaPresent: request._meta != null || call._meta != null,
        ...(autoReview ? { autoReview } : {}),
        inputShape: shape(call.rawInput),
        options: OPTION_KINDS.filter((kind) => request.options.some((option) => option.kind === kind)),
    };
}
//# sourceMappingURL=permission.js.map