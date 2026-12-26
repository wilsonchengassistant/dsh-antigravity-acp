/**
 * ACP 回合用量与上下文水位对账（路线 1：OTel 异步校准 + 跨 Turn 前缀增量 + 末步权威收口）。
 *
 * 背景：
 * - 单次 ACP `session/prompt` 内的多步工具调用期间，`usage_update` 只推送 `{ size, used }`
 *   （其中 `used = input + cacheRead + cacheWrite + output`），无分桶明细；
 * - 启用 `agy` 内置 loopback OTel `/v1/traces` 后，每次模型调用完成后会在 0–2s 内到达
 *   完整的 `antigravity.gen_ai.usage` 六桶真值（含 `cache_creation`、`thinking_output_tokens`
 *   及 `execution_id` / `generator.index`）；
 * - 本模块绝不在工具步结算时阻塞等待 OTel：
 *   1. 若当步 OTel 已到达，直接按真实比例拆分；
 *   2. 若尚未到达，用「跨 Turn 连续前缀增量法」估算当步分桶，并用前序已到达的 OTel 真值
 *      以套叠守恒公式实时纠偏累计误差（即使缓存过期或 Claude 发生 `cache_creation` 也能一步自愈）；
 *   3. 末步用 `PromptResponse.usage`（0ms 到达）做权威总账收口，并保留上下文水位护栏。
 */
import type { Usage as AcpUsage } from '@agentclientprotocol/sdk';
import type { TokenUsage } from '@deepseek-ai/dsh-llm';
import type { OtelUsageSample } from '../bridge/otel-receiver.js';
interface NormalizedAcpUsage {
    inputTokens: number;
    outputTokens: number;
    cacheReadTokens: number;
    cacheWriteTokens: number;
    reasoningTokens?: number;
    totalTokens: number;
}
export declare function normalizeAcpUsage(raw: AcpUsage | null | undefined): NormalizedAcpUsage | undefined;
/**
 * 按 ACP `sessionId` 维护跨 Turn 的轻量化上下文前缀与已见 `executionId` 内存。
 * 供复用会话首步延续前缀缓存基线，并隔离上一回合晚到的 OTel span。
 */
export declare class SessionUsageMemory {
    #private;
    getContextTokens(sessionId: string): number;
    hasSeenExecution(sessionId: string, executionId: string): boolean;
    recordContextTokens(sessionId: string, tokens: number): void;
    markExecutionSeen(sessionId: string, executionId: string): void;
    /** 回合结束后才晚到的 OTel span：更新前缀水位并登记 executionId，防止串入下一回合。 */
    noteLateOtelSample(sample: OtelUsageSample): void;
    delete(sessionId: string): void;
    clear(): void;
}
export interface TurnUsageAccountingOptions {
    /** 复用已有 ACP 会话时，上一回合结束时的上下文前缀水位；新会话传 0 或省略。 */
    initialContextTokens?: number;
    /** 判断指定 `executionId` 是否属于历史回合，防止晚到 OTel span 污染本回合。 */
    isPriorExecution?: (executionId: string) => boolean;
    /** 本回合开始时间戳（ms），用于过滤回合前产生的晚到 span。 */
    turnStartedAtMs?: number;
    /** 观测到新的上下文前缀水位时同步回写给会话内存。 */
    onContextObserved?: (contextTokens: number) => void;
    /** 本回合首次绑定 `executionId` 时回调登记。 */
    onExecutionBound?: (executionId: string) => void;
}
export declare class TurnUsageAccounting {
    #private;
    constructor(options?: TurnUsageAccountingOptions);
    noteObservedUsed(used: number): void;
    /**
     * 吸收一条来自本地 OTel `/v1/traces` 的真实模型调用样本。
     * 返回 `true` 表示已归属本回合，`false` 表示重复或属于其他回合（被安全忽略）。
     */
    noteOtelUsage(sample: OtelUsageSample): boolean;
    emitIntermediateStep(): TokenUsage | undefined;
    reconcileFinalStep(rawUsage?: AcpUsage | null): TokenUsage | undefined;
}
export {};
