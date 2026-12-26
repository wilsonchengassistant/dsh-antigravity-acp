/**
 * DSH 会话冷重放、增量 prompt、压缩分支 prompt 拼装与用户请求归属判定。
 * 消息编码、图像读取与工具回包渲染已拆分至 `./prompt-blocks.ts` 并在此统一重导出。
 */
import type { ContentBlock } from '@agentclientprotocol/sdk';
import type { RequestMessage, ToolSchema } from '@deepseek-ai/dsh-llm';
import { type ImageContentOptions } from './prompt-blocks.js';
export { buildMidTurnHostContent, buildToolResultContent, encodeMessage, type ImageContentOptions, type ImageReader, MID_TURN_EVENTS_CLOSE, MID_TURN_EVENTS_NOTICE_TEXT, MID_TURN_EVENTS_OPEN, OFFLOADED_MEDIA_HINT_TEXT, } from './prompt-blocks.js';
export declare const HISTORY_OPEN = "<dsh-conversation-history>";
export declare const HISTORY_CLOSE = "</dsh-conversation-history>";
export declare const CURRENT_REQUEST_OPEN = "<dsh-current-request>";
export declare const CURRENT_REQUEST_CLOSE = "</dsh-current-request>";
export declare const COMPACTION_SCOPE_OPEN = "<dsh-compaction-scope>";
export declare const COMPACTION_SCOPE_CLOSE = "</dsh-compaction-scope>";
export declare const TOOL_POLICY_TEXT: string;
export declare const NATIVE_IMAGE_GEN_POLICY_LINE = "- \u5DF2\u5F00\u542F Antigravity \u539F\u751F\u751F\u56FE\u80FD\u529B\uFF1A\u9700\u8981\u751F\u6210\u6216\u7F16\u8F91\u56FE\u7247\u65F6\uFF0C\u5141\u8BB8\u76F4\u63A5\u8C03\u7528\u539F\u751F `generate_image`\uFF08Nano Banana\uFF09\uFF0C\u5165\u53C2\u4E3A `Prompt`\u3001`ImageName`\uFF08\u5B89\u5168\u77ED\u6587\u4EF6\u540D\uFF0C\u4E0D\u542B\u8DEF\u5F84\u5206\u9694\u7B26\uFF09\u3001\u53EF\u9009 `AspectRatio`\uFF081:1/2:3/3:2/3:4/4:3/9:16/16:9\uFF09\u4E0E\u53EF\u9009 `ImagePaths`\uFF08\u6700\u591A 3 \u5F20\u53C2\u8003\u56FE\uFF0C\u4EC5\u5141\u8BB8\u5F53\u524D\u5DE5\u4F5C\u533A\u6216\u672C\u4F1A\u8BDD\u5A92\u4F53\u76EE\u5F55\u5185\u7684\u56FE\u7247\u7EDD\u5BF9\u8DEF\u5F84\uFF09\u3002\u751F\u6210\u7ED3\u679C\u4F1A\u843D\u76D8\u5230\u672C\u4F1A\u8BDD\u5A92\u4F53\u76EE\u5F55\uFF1B\u82E5\u9700\u4FDD\u5B58\u5230\u5DE5\u4F5C\u533A\u6216\u5C55\u793A\u7ED9\u7528\u6237\uFF0C\u53EF\u7EE7\u7EED\u4F7F\u7528\u968F\u4F1A\u8BDD\u5DE5\u5177\u590D\u5236\u5230\u5DE5\u4F5C\u533A\u5E76\u901A\u8FC7 `present` \u6216 Markdown \u56FE\u7247\u94FE\u63A5\u5448\u73B0\u3002";
export declare function buildToolPolicyText(options?: {
    readonly enableNativeImageGeneration?: boolean;
}): string;
export declare const HISTORY_NOTICE_TEXT: string;
export declare const CURRENT_REQUEST_NOTICE_TEXT: string;
/** 真实请求（含 `/goal` 自动续轮与定时/IM/Webhook 请求）开启新轮次；宿主上下文通知不改变当前请求归属。 */
export declare function isDirectUserRequest(message: RequestMessage): boolean;
/** 判断用户侧消息是否为子智能体/团队中继驱动源。 */
export declare function isTurnDriverRequest(message: RequestMessage): boolean;
/** 判断消息是否为宿主 `/compact` 或 `dsh-live-compact` 产出的压缩检查点（`compact-checkpoint` / `spine-checkpoint` / `spine-fold`）。 */
export declare function isCompactionCheckpointMessage(message: RequestMessage): boolean;
export declare function hasPriorConversation(messages: readonly RequestMessage[]): boolean;
/**
 * 判断消息历史里是否存在归属当前 provider 的已交付回复。
 *
 * - 若老会话此前全部回复都来自其它 provider（例如 DeepSeek / Qwenwork），首次切入
 *   Antigravity ACP 时本地不可能存在 ACP 映射，应返回 `false` 让协调器平滑 `reset-fresh`；
 * - 若已有当前 provider 的回复（或无 provider 标注的历史/测试消息），返回 `true` 继续走映射恢复校验。
 */
export declare function hasPriorProviderConversation(messages: readonly RequestMessage[], provider: string): boolean;
/**
 * 最近一条 assistant 回复是否**明确**来自其它 provider（`source.provider` 为非空字符串且不等于当前 provider）。
 *
 * 用于 Gemini → 其它 provider → Gemini 的切回：期间 ACP 会话从未看到外部回复，即使映射缺失也可以安全
 * `reset-fresh` 冷重放。来源不明（无 source / 空 provider）一律返回 `false`，保留原有不可恢复保护。
 */
export declare function lastAssistantFromOtherProvider(messages: readonly RequestMessage[], provider: string): boolean;
export declare function latestUserRequest(messages: readonly RequestMessage[]): RequestMessage | undefined;
export declare function currentRequestBlock(messages: readonly RequestMessage[]): ContentBlock | undefined;
/**
 * 冷重放（`buildFullPrompt`）单次发送的 UTF-8 字节预算。
 *
 * `agy acp` 单次 `USER_INPUT` 在旧版约 178 KB（claims #37）、`agy 1.6.3` 实测约 148–149 KB 起会从尾部静默截断，
 * 截掉的恰是最近几轮与 `<dsh-current-request>`（首轮 system 超限时甚至会截掉首条用户消息）。
 * 按 UTF-8 字节计（≥ 字符数）并留出余量，保证当前请求必定送达。
 */
export declare const FULL_PROMPT_BYTE_BUDGET = 140000;
export type SystemBudgetCompactionMode = 'summary' | 'strip';
export interface FullPromptBudgetReport {
    /** 裁剪前文本总字节数。 */
    originalBytes: number;
    /** 裁剪后文本总字节数。 */
    finalBytes: number;
    /** 被替换为省略标记的工具结果条数。 */
    elidedToolResults: number;
    /** 被压缩掉 reasoning/tool-call 参数细节的 assistant 消息条数。 */
    elidedAssistantMessages: number;
    /** 被整体省略的较早消息条数。 */
    droppedMessages: number;
    /** 被替换为省略标记的宿主上下文通知条数。 */
    droppedNotices: number;
    /** 通过历史段当前请求去重节省的 UTF-8 字节数（正文仍在末尾 `<dsh-current-request>` 完整保留）。 */
    dedupedCurrentRequestSavedBytes?: number;
    /** 若触发了 PTC SDK system 注释渐进压缩，记录最终档位。 */
    compactedSystemMode?: SystemBudgetCompactionMode;
    /** 通过 PTC SDK system 注释压缩节省的 UTF-8 字节数。 */
    compactedSystemSavedBytes?: number;
}
export interface FullPromptOptions extends ImageContentOptions {
    /** 覆盖默认字节预算（测试用）；`Infinity` 关闭裁剪。 */
    byteBudget?: number;
    /** 是否已开启 `agy` 原生 Nano Banana（`generate_image`）生图能力。 */
    enableNativeImageGeneration?: boolean;
    onBudget?: (report: FullPromptBudgetReport) => void;
}
/**
 * 在字节预算内挑选要重放的消息：
 * 1. 先把「当前请求之前」的工具结果从最旧开始替换为显式省略标记；
 * 2. 仍超出则从最旧开始整条省略当前请求之前的非 system / 非压缩检查点消息，并插入一条省略说明；
 * 3. 仍超出再省略当前请求之后、最后一条 assistant 之前的工具结果；
 * 4. 仍超出先压缩当前请求之后、最后一条 assistant 之前 assistant 消息的 reasoning，再按单块门控压缩其长 tool-call 参数；
 * 5. 仍超出再省略当前请求之后的可省略瞬态宿主通知（先 lastAssistant 之前、再其后，遵循 ContextForm 保护规则/记忆/工具增量）；
 * 6. 极端超限时先压缩最近一条 assistant 的 reasoning，仍超预算才压缩其长 tool-call 参数（保留 id/name/可见正文）。
 * 系统消息、压缩检查点、最新用户请求、中继驱动消息、受保护指令/记忆/工具目录增量、assistant 可见正文与最后一条 assistant 之后的最新工具结果永不省略；短对话原样返回。
 */
export declare function fitMessagesToBudget(messages: readonly RequestMessage[], fixedBytes: number, budget: number): {
    messages: RequestMessage[];
    report: FullPromptBudgetReport;
};
export declare function buildFullPrompt(system: string | undefined, messages: readonly RequestMessage[], tools: readonly ToolSchema[], options: FullPromptOptions): Promise<ContentBlock[]>;
export declare function buildDeltaPrompt(messages: readonly RequestMessage[], options: ImageContentOptions): Promise<ContentBlock[]>;
export interface CompactionDeltaOptions extends ImageContentOptions {
    /** 源 ACP 会话已发送的消息数，用于判断宿主是否排除了近期保留尾巴。 */
    sourceSentCount?: number;
    /** 显式标明被压缩区间是否严格短于源会话已发送历史（优先于 `sourceSentCount` 长度推断）。 */
    truncatedPrefix?: boolean;
    /** 步间 `context-overflow` 压缩包含刚执行但尚未交付给 ACP 的工具结果时，随增量一并补发。 */
    extraUndeliveredMessages?: readonly RequestMessage[];
}
/**
 * 为走 `session/fork` 免重放路径的 `purpose === 'compaction'` 构造轻量增量 prompt：
 * - 不重放前面已存在于源 ACP 会话中的 150 KB+ 历史，只发送末尾压缩指令消息；
 * - 若被压缩区间严格短于源会话已发消息数（宿主在压缩范围之外保留了近期尾巴），附带范围边界锚点提示，
 *   避免摘要重复概括已被宿主原样保留的尾部对话。
 */
export declare function buildCompactionDeltaPrompt(messages: readonly RequestMessage[], options: CompactionDeltaOptions): Promise<ContentBlock[]>;
