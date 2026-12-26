import type { CliModelEntry } from '../shared/model-families.js';
import type { QuotaAllowance, QuotaProbeOptions } from '../shared/model-groups.js';
import type { QuotaBucket, QuotaGroup, QuotaSnapshot } from '../shared/rpc-contract.js';
import type { CliRun } from './cli-runner.js';
/** Host 侧额度快照缓存有效期（CLI 单次冷启约 6–7s，2 分钟缓存 + SWR 兼顾实时性与流畅度）。 */
export declare const QUOTA_CACHE_MS = 120000;
/** 429 交叉校验的额度探测时限。CLI 单次冷启约 6–7s；超时或出错一律按「未知」处理，不拖住失败收尾。 */
export declare const QUOTA_PROBE_TIMEOUT_MS = 12000;
/** `agy 1.5.30+` 在额度 bucket 上新增的稳定 `id` 字段（兼容 `QuotaBucket`）。 */
export interface AgyUsageBucket extends QuotaBucket {
    id?: string;
}
export interface AgyUsageGroup extends Omit<QuotaGroup, 'buckets'> {
    buckets: AgyUsageBucket[];
}
/** `agy 1.5.30+` 在 `command.data` 上新增的顶层 `description` 说明（兼容 `QuotaSnapshot`）。 */
export interface AgyUsageSnapshot extends Omit<QuotaSnapshot, 'groups'> {
    description?: string;
    groups: AgyUsageGroup[];
}
export declare function fetchAgyModels(run: CliRun, cliPath: string, homeDir?: string, signal?: AbortSignal): Promise<CliModelEntry[]>;
export declare function parseAgyUsage(value: unknown, updatedAt?: string): AgyUsageSnapshot;
export declare function fetchAgyUsage(run: CliRun, cliPath: string, homeDir?: string, signal?: AbortSignal): Promise<AgyUsageSnapshot>;
/**
 * 强制跑一次 `agy usage --json` 并判定指定模型是否还有额度。不走 Host 侧 2 分钟缓存：
 * 调用方刚收到上游 429，缓存里的旧读数正是这次要核对的对象。
 * 任何失败（CLI 缺失、超时、账号拒绝、输出不合预期）都返回 `unknown`，绝不抛出。
 */
export declare function probeQuotaAllowance(run: CliRun, cliPath: string, model: string | undefined, homeDir?: string, parentSignal?: AbortSignal, options?: QuotaProbeOptions): Promise<QuotaAllowance>;
