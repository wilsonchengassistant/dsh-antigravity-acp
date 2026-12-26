import type { ContentBlock, GenerateOptions as LlmGenerateOptions, RequestMessage } from '@deepseek-ai/dsh-llm';
type GenerateOptions = LlmGenerateOptions<string>;
export declare const ROUTE_FINGERPRINT_VERSION = 3;
/** `@deepseek-ai/dsh-compaction-tool-result-pruner` 原地替换长工具结果中段时写入的固定标记。 */
export declare const DSH_TOOL_RESULT_PRUNE_MARKER = "\n\n[... tool result middle pruned ...]\n\n";
export declare function messageId(message: RequestMessage): string;
export declare function messageSourceKind(message: RequestMessage): string | undefined;
export declare function messageSourceForm(message: RequestMessage): string | undefined;
/**
 * 判断消息是否为允许被宿主/插件原地退休而不破坏热复用的注入上下文：
 * - 全部 `role === 'developer'` 注入消息（如 `dsh-mnemon` 快照 / 工具目录增量）；
 * - `role === 'user'` 且非真实用户或子智能体驱动请求（`!isTurnDriverRequest(message)`）、
 *   非压缩检查点（`compact-checkpoint` / `spine-checkpoint` / `spine-fold`）、且 `source.form` 明确声明为 `'notice'` / `'snapshot'`
 *   的瞬态上下文（如 `dsh-world` 自动联想与闹钟快照、宿主 `runtime-context` 等）。
 */
export declare function isRetirableInjectedMessage(message: RequestMessage): boolean;
export declare function messageValue(message: RequestMessage): unknown;
/** 键序无关的稳定 JSON 序列化。 */
export declare function stableJson(value: unknown): string;
export declare function reusableSessionKey(options: Pick<GenerateOptions, 'sessionId' | 'purpose'>): string | undefined;
/**
 * 唯一路由指纹：只覆盖建会话后不可热改的维度（provider / model / effort / system）。
 * 工具目录刻意不参与，由 `toolsDigest` 单独记诊断日志。
 */
export declare function routeFingerprint(options: Pick<GenerateOptions, 'provider' | 'model' | 'reasoningEffort' | 'system'>): string;
/**
 * 去掉思考档位的路由指纹（provider / 模型 / system）。
 *
 * 思考档位是 ACP 的运行时 `config_option`，可在复用或 `session/resume` 时通过
 * `session/set_config_option` 原位切换，无需重开会话或全量重放历史。
 */
export declare function routeBaseFingerprint(options: Pick<GenerateOptions, 'provider' | 'model' | 'system'>): string;
/**
 * 去掉模型与思考档位的路由指纹（仅覆盖 provider / system）。
 *
 * 模型与思考档位均为 ACP 的运行时 `config_option`，只要 provider 与 system 保持一致，
 * 切换模型或档位均可在原 ACP 会话上通过 `session/set_config_option` 原位续聊（免重放）；
 * 只有 system 本身变化才视为不可恢复。
 */
export declare function routeSystemFingerprint(options: Pick<GenerateOptions, 'provider' | 'system'>): string;
export declare function toolsDigest(tools: GenerateOptions['tools'] | undefined): string;
/** 仅用于诊断日志：汇总 `messages` 中所有 `role === 'system'` 消息的内容摘要。 */
export declare function systemMessagesDigest(messages: readonly RequestMessage[]): string;
/** 判断消息序列是否包含宿主 `/compact` 或 `dsh-live-compact` 产生的压缩检查点。 */
export declare function hasCompactionCheckpoint(messages: readonly RequestMessage[]): boolean;
/**
 * 判断消息切片中是否实际出现过 DSH 宿主确定性原地缩减痕迹（工具结果中段裁剪或图片 offload）。
 * 用于约束跨进程重启后 `coreSkeletonHash` 校验仅对真实宿主缩减生效，防止普通内容篡改绕过。
 */
export declare function hasPrunedOrOffloadedMutation(messages: readonly RequestMessage[]): boolean;
/**
 * 精确校验单条历史消息是否与已发送原消息等价，或仅经历了 DSH 宿主确定性原地缩减：
 * - `system`：仅锚定槽位角色（兼容热重载刷新系统提示）；
 * - `user`：同 ID 下允许 `image/offload` 单调给图片块置 `offloaded: true`，文本不得篡改；
 * - `tool`：同 ID、同 `toolCallId`、同 `isError` 下允许 `dsh-compaction-tool-result-pruner`
 *   将文本中段替换为标准标记（且头尾严格匹配原文本前后缀）以及 `image/offload` 置 `offloaded: true`；
 * - `assistant` / `developer`：必须严格全等。
 */
export declare function historyMessageMatches(original: RequestMessage, candidate: RequestMessage): boolean;
export declare function messageFingerprint(message: RequestMessage): string;
/**
 * 耐宿主原地缩减的骨架指纹：
 * - `tool` 锚定 `id / role / toolCallId / isError`，对 `dsh-compaction-tool-result-pruner`
 *   中段裁剪与 `image/offload` 保持不变；
 * - `user` 仅剥离图片块上的 `offloaded` 标记，任何文本改写仍会令指纹失效；
 * - `system / assistant / developer` 与 `messageFingerprint` 完全一致。
 */
export declare function messageSkeletonFingerprint(message: RequestMessage): string;
export declare function prefixHash(messages: readonly RequestMessage[], count?: number): string;
export declare function prefixMatches(messages: readonly RequestMessage[], sentCount: number, sentHash: string): boolean;
/** 提取排除可退役注入消息（`developer` 及 `user` 瞬态 `notice`/`snapshot`）后的对话主干消息。 */
export declare function coreMessages(messages: readonly RequestMessage[]): RequestMessage[];
/** 计算对话主干（排除可退役注入消息）的前缀哈希。 */
export declare function corePrefixHash(messages: readonly RequestMessage[], count?: number): string;
/** 计算对话主干的耐裁剪骨架前缀哈希（供跨进程 resume 识别工具结果裁剪与图片 offload）。 */
export declare function coreSkeletonPrefixHash(messages: readonly RequestMessage[], count?: number): string;
/** 单条可退役注入消息的稳定短指纹（128 bit hex），用于检测纯退休 vs 原地改写/中插。 */
export declare function developerDigest(message: RequestMessage): string;
/** 按顺序提取已发送消息序列中全部可退役注入消息（`developer` 及 `user` 瞬态 `notice`/`snapshot`）的指纹。 */
export declare function developerMessageDigests(messages: readonly RequestMessage[]): string[];
/**
 * 尝试在「宿主/插件批量退休历史可退役注入消息（如 `developer` 快照或 `user` 瞬态 `notice`/`snapshot`）」后原位对齐游标。
 *
 * 只有当以下条件全部满足时才返回对齐后的 `deltaStartIndex`，否则返回 `undefined`：
 * 1. 对话主干消息的前 `coreSentCount` 条与 `coreSentHash` 100% 一致；
 * 2. 历史主干区间内的可退役注入消息是 `sentDeveloperDigests` 的严格有序子序列
 *    （即仅发生了纯退休删除，没有原地改写旧内容，也没有在历史中间插入新内容）；
 * 3. 若历史主干末尾紧邻着上轮已发过且未退休的可退役注入消息，游标自动越过它们，
 *    精准停在上一轮 assistant 输出（或新增量）之前。
 */
export declare function resolveDeveloperRetirementOffset(messages: readonly RequestMessage[], record: {
    readonly coreSentCount?: number;
    readonly coreSentHash?: string;
    readonly sentDeveloperDigests?: readonly string[];
}): number | undefined;
/**
 * 统一对齐已发送历史前缀，返回紧接已发送区间的游标偏移：
 * 1. 优先 O(1) 严格 `prefixMatches`；
 * 2. 内存持有 `sentMessages` 时，双指针逐条验证：允许 `system` 刷新、`developer` 退休、
 *    `dsh-compaction-tool-result-pruner` 标准中段裁剪与 `image/offload` 单调卸载，
 *    严格拒绝任何其它内容篡改或历史中插；
 * 3. 跨进程持久化记录无 `sentMessages` 时，先尝试精确 `coreSentHash`，再在确认存在真实
 *    工具结果裁剪或图片 offload 痕迹的前提下验证 `coreSkeletonHash`。
 */
export declare function resolveAlignedPrefixOffset(messages: readonly RequestMessage[], record: {
    readonly sentCount: number;
    readonly sentHash: string;
    readonly coreSentCount?: number;
    readonly coreSentHash?: string;
    readonly coreSkeletonHash?: string;
    readonly sentDeveloperDigests?: readonly string[];
    readonly sentMessages?: readonly RequestMessage[];
}): {
    readonly offset: number;
    readonly adjusted: boolean;
} | undefined;
/**
 * 校验 `prefix` 是否是内存已发送历史 `sentMessages` 的严格有序真前缀（允许 `system` 刷新、
 * 可退役注入消息退休、工具结果中段裁剪与图片 offload）。
 * 用于阶段 2 压缩保留近期尾巴（截断点可落在多步工具回合中间的 `tool/result` 上）时精确验证归属。
 */
export declare function isVerifiedSentPrefix(prefix: readonly RequestMessage[], sentMessages: readonly RequestMessage[]): boolean;
/**
 * 兜底判断：当消息条数因宿主/插件退休历史注入而 `<= sentCount`（且无 `compact-checkpoint`）时，
 * 验证当前消息尾部是否保留了上一轮已交付的 `outputHash` 连续 assistant 输出，且其后存在合法的新增量输入。
 *
 * 用于区分「历史注入被批量退休 + 新一轮用户输入（应平滑 reset-fresh）」与
 * 「重复发送旧请求 / 历史被截断回退到早期轮次（仍应保持 unrecoverable）」。
 */
export declare function hasMatchingTailOutputWithNewInput(messages: readonly RequestMessage[], expectedOutputHash: string | undefined): boolean;
/**
 * 兜底判断：当消息条数因宿主/插件退休历史注入而 `<= sentCount`（且无 `compact-checkpoint`）时，
 * 验证历史中仍保留上一轮已交付的 `outputHash` 连续 assistant 输出，且其后出现明确来自其它 provider
 * 的最新回复与新输入（含跨 provider 工具续轮回包）。
 *
 * 用于区分「历史注入缩减 + 跨 provider 切回（应平滑 reset-fresh）」与
 * 「重复发送旧前缀 / 截断回退到早期轮次（仍应保持 unrecoverable）」。
 */
export declare function hasForeignSwitchbackAfterOutput(messages: readonly RequestMessage[], expectedOutputHash: string | undefined, provider: string): boolean;
export declare function outputHash(blocks: readonly ContentBlock[]): string;
export declare function outputMatches(fresh: readonly RequestMessage[], expected: string | undefined): boolean;
/**
 * 迟到结果只能配对本次已交付输出中的调用，不能从历史其它轮次搜索同名 ID。
 * 输出必须完整命中 outputHash；调用与结果 ID 均唯一、非空且集合相等。
 * system/developer 与宿主上下文通知不开启新轮次，真实 user 输入之后的结果则不属于本次工具续轮。
 */
export declare function hasMatchingLateToolResults(fresh: readonly RequestMessage[], expected: string | undefined): boolean;
export declare function looksLikeInterruptedTurn(fresh: readonly RequestMessage[], expected: string | undefined): boolean;
export declare function incrementalMessages(messages: readonly RequestMessage[], sentCount: number, options?: {
    skipToolResults?: boolean;
}): RequestMessage[];
export declare class ContinuationState {
    #private;
    constructor(options: GenerateOptions);
    emitted(block: ContentBlock): void;
    isHostContext(message: RequestMessage): boolean;
    trimTrailingHostContext(messages: readonly RequestMessage[]): readonly RequestMessage[];
    /**
     * 从消息尾部提取当前批次全部 `role === 'tool'` 结果，跨越其中穿插及尾随的新到达宿主上下文通知。
     * 遇到任何真实用户输入或非宿主通知消息即停止，保证不跨越回合边界。
     */
    extractTrailingToolBatch(messages: readonly RequestMessage[]): {
        readonly toolResults: RequestMessage[];
        readonly tailStartIndex: number;
        readonly tailHostMessages: RequestMessage[];
    };
    accepts(options: GenerateOptions, resultCount: number): boolean;
    /**
     * 校验续轮并返回本步新到达、需随 MCP 工具回包透传的宿主消息（必须在 `rotateContinuation` 之前调用）。
     */
    collectMidTurnHostMessages(options: GenerateOptions, resultCount: number): RequestMessage[];
}
/** 持有续轮账本的宿主（adapter 里是 `ActiveConversation`）。 */
export interface ContinuationHost {
    continuation: ContinuationState;
}
/**
 * 续轮被接受后立刻换一本新账本，返回新账本。
 *
 * `ContinuationState` 的语义是「**一次** prompt 的历史 + 这次 prompt 产出的块」：
 * `#history` 在构造时冻结，`#emitted` 只增不减。一个 ACP 会话里 agent 可以连着
 * 发起多段工具调用（每段都是同一 prompt 的续轮），若不换账本：
 * - `#history` 停在最早那次请求上；
 * - `#emitted` 把第 2、3… 段的输出全部累加。
 *
 * 于是从第二段工具调用起 `accepts()` 恒为假，adapter 会误判「输入已偏离当前
 * 工具续轮」而 abort 整个回合；abort 又把会话标成 `cancelled`，下一轮
 * `evaluateRecordContinuity` 只在尾部看到未投递的工具结果与旧 assistant 输出，
 * 直接报 `AGY_SESSION_UNRECOVERABLE（没有可发送的增量消息）`，对话报废。
 *
 * 因此「接受续轮」与「换账本」必须是同一个原子动作，见
 * `AntigravityAcpAdapter.#streamSerialized`。
 */
export declare function rotateContinuation(host: ContinuationHost, options: GenerateOptions): ContinuationState;
export {};
