/**
 * 模型家族折叠与思考档位排序常量（纯函数，无 Node/Runtime 依赖，供 `agy-cli` 与 `CatalogStore` 共用）。
 */
export declare const EFFORT_ORDER: readonly ["none", "low", "medium", "high", "xhigh", "max"];
export declare const TIER_LABELS: Readonly<Record<string, string>>;
export declare const TIER_SUFFIX_RE: RegExp;
export declare function effortRank(tier: string): number;
export interface CliModelEntry {
    id: string;
    name: string;
    /** 该家族在 `agy models` 原始清单中实际出现过的思考档位（`[]` 表示无档位模型）。 */
    tiers?: readonly string[];
}
export declare function parseAgyModels(text: string): CliModelEntry[];
/**
 * 把 `agy models` 档位化的原始行（如 `claude-opus-5-5-high`、`gemini-4-hydrogen-xhigh`）
 * 折叠成家族行，并保留每个家族实际声明的档位清单（供 `CatalogStore` 精准按模型暴露档位）。
 */
export declare function foldCliModelFamilies(rows: readonly CliModelEntry[]): CliModelEntry[];
