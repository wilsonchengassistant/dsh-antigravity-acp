import type { QuotaBucket, QuotaSnapshot } from './rpc-contract.js';
export interface ModelDisplayGroup {
    key: string;
    name: string;
}
/** 去掉模型 ID 末尾的思考档位后缀（如 `-xhigh`）。 */
export declare function stripModelTierSuffix(modelId: string): string;
/**
 * 为设置页模型列表推导展示分组（与额度池解耦，按主前缀动态归类）。
 */
export declare function modelDisplayGroup(id: string | undefined | null, fallbackName?: string): ModelDisplayGroup;
/** 设置页模型分组排序权重（常见厂商靠前，未知动态分组按字典序，other 垫底）。 */
export declare function compareModelDisplayGroups(a: ModelDisplayGroup, b: ModelDisplayGroup): number;
/** 规范化隐藏模型列表：去空白、去重、字典序排序，确保脏值比较与序列化稳定。 */
export declare function canonicalHiddenModels(input: unknown): string[];
export declare function sameHiddenModels(a: unknown, b: unknown): boolean;
export interface GroupedQuotaEntry {
    key: string;
    id?: string;
    name: string;
    description?: string;
    models: string[];
    buckets: QuotaBucket[];
}
/**
 * 以上游返回的 `groups` 为准构建额度分组视图（按 id/名称合并同类项，保留空 buckets 组便于排障）。
 */
export declare function groupedQuotas(data: QuotaSnapshot | null | undefined, fallbackOtherName?: string): GroupedQuotaEntry[];
export type QuotaMatchKind = 'exact' | 'specific' | 'family-fallback';
export interface QuotaGroupMatch {
    group: GroupedQuotaEntry;
    matchKind: QuotaMatchKind;
}
/**
 * 为给定模型匹配最相关的上游额度组，并返回命中层级（`exact` / `specific` / `family-fallback`）。
 */
export declare function resolveQuotaGroupForModel(groups: readonly GroupedQuotaEntry[], model: string | undefined): QuotaGroupMatch | undefined;
/** 为给定模型匹配最相关的额度组（薄包装，需要区分命中层级时请用 `resolveQuotaGroupForModel`）。 */
export declare function matchQuotaGroupForModel(groups: readonly GroupedQuotaEntry[], model: string | undefined): GroupedQuotaEntry | undefined;
/**
 * 429 交叉校验：模型所属额度组的每个已知窗口至少要有这么多剩余，才判定「额度仍有余量」。
 * 取 2% 是为了不把贴着上限的尾巴当成余量。
 */
export declare const QUOTA_ALLOWANCE_MIN_FRACTION = 0.02;
/**
 * 额度交叉校验结论：
 * - `remaining`：模型所属额度组的每个已知窗口都有余量；
 * - `exhausted`：至少一个窗口不高于 {@link QUOTA_ALLOWANCE_MIN_FRACTION}；
 * - `unknown`：快照不可用、没有匹配的额度组，或有启用窗口拿不出能证明高于阈值的读数。
 */
export type QuotaAllowance = 'remaining' | 'exhausted' | 'unknown';
/** 额度交叉校验选项。 */
export interface QuotaProbeOptions {
    /**
     * 是否允许仅靠主家族词元回退（`family-fallback`）命中的额度组推翻上游通告；默认 `true`。
     * 对上游显式 `QUOTA` 耗尽文案（如 `Individual quota reached` / `5-hour usage limit reached`）设为 `false`，
     * 避免未知子模型因主家族组仍有余量而误把真实子限额耗尽改判为 `RATE_LIMIT`。
     */
    readonly allowFamilyFallback?: boolean;
}
/** 额度交叉校验的详细判定结果（保留额度组命中层级）。 */
export interface QuotaAllowanceCheck {
    readonly allowance: QuotaAllowance;
    readonly matchKind?: QuotaMatchKind;
}
/**
 * 从额度快照判定指定模型是否还有额度并返回命中层级（纯函数，无 IO）。
 * 上游 429 的文案分不清「套餐额度耗尽」与「按分钟的速率限制」，这里以额度组各窗口的剩余比例为准。
 */
export declare function checkQuotaAllowanceForModel(snapshot: QuotaSnapshot, model: string | undefined): QuotaAllowanceCheck;
/**
 * 从额度快照判定指定模型是否还有额度（纯函数，无 IO）。
 * 需区分命中层级时请用 {@link checkQuotaAllowanceForModel}。
 */
export declare function quotaAllowanceForModel(snapshot: QuotaSnapshot, model: string | undefined): QuotaAllowance;
