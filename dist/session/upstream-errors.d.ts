/**
 * `agy acp` 回合错误码与伪正文上游错误通告分类器（纯函数，无 IO）。
 *
 * `agy acp` 的 `sendStepUpdatesForGen` 会以 `\n⚠ %s\n` 正文 + `stopReason: "end_turn"`
 * 透出上游错误通告；本模块将其结构化映射为 DSH `LlmFailure`，避免误判为成功回复或令 `/goal` 空转。
 */
import type { LlmFailure } from '@deepseek-ai/dsh-llm';
import { AGY_TURN_ERROR, AGY_TURN_UNEXPECTED } from '../core/errors.js';
export { AGY_TURN_ERROR, AGY_TURN_UNEXPECTED };
export declare function isModelNotFoundErrorText(text: string): boolean;
/**
 * 识别 `agy acp` 的 `sendStepUpdatesForGen` 以 `\n⚠ %s\n` 正文 + `stopReason: "end_turn"`
 * 透出的上游错误通告，返回结构化 `LlmFailure`：
 * - 额度/积分耗尽类通告统一归类到 DSH 标准 `QUOTA` 码（不触发默认重试，且立刻经 `agent/error` disarm `/goal`）；
 * - 验证、封禁/账单、模型不可用、执行器报错、高流量过载及标准 `STATUS (code NNN):` 通告归类到 `AGY_UPSTREAM_ERROR_NOTICE`。
 */
export declare function classifyUpstreamErrorNotice(text: string, toolCallSeen: boolean): LlmFailure | undefined;
export declare function describeUpstreamErrorNotice(text: string, toolCallSeen: boolean): string | undefined;
/**
 * 提取单行 `⚠ …` 通告里紧跟警示符的原文（警示符后允许换行；去掉首尾空白，最长 200 字符）；
 * 不是这种形状时返回 `undefined`。
 * 供调用方在推翻文案分类后，仍然只转述上游原话而不带上已被否定的判断。
 */
export declare function upstreamNoticeDetail(text: string): string | undefined;
/**
 * 判断本步迄今累积的文本是否仍可能是一条单行 `⚠ …` 上游错误通告。
 *
 * 用于在 `end_turn` 结算前轻量暂缓可疑的 `⚠` 单行碎片：
 * - 首非空字符不是 `⚠` 的普通正文立即返回 `false`（零流式延迟）；
 * - 出现第二行非空正文或超长时立即返回 `false` 并透传；
 * - 确认是错误通告后丢弃暂缓文本，避免探测挂起期间聊天区闪现原文或用户取消时经宿主 `interruptedBlocks()` 写入正式对话历史。
 */
export declare function couldBeSingleLineWarningNotice(text: string): boolean;
/**
 * 判断已分类的上游错误通告是否属于「429 / 额度 / 资源耗尽」候选，需在收尾前做一次实时额度交叉校验。
 * 覆盖：
 * - 显式 `QUOTA` 通告；
 * - 带 `status: 429` 的状态前缀通告（如 `RESOURCE_EXHAUSTED (code 429): ...`）；
 * - 不带状态前缀的裸 `⚠ Resource has been exhausted ...` 通告。
 */
export declare function isQuotaCrossCheckCandidate(text: string, notice: LlmFailure): boolean;
