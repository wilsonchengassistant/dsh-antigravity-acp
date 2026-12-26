/**
 * 模型家族折叠与思考档位排序常量（纯函数，无 Node/Runtime 依赖，供 `agy-cli` 与 `CatalogStore` 共用）。
 */
export const EFFORT_ORDER = ['none', 'low', 'medium', 'high', 'xhigh', 'max'];
export const TIER_LABELS = {
    none: 'None',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    xhigh: 'Extra High',
    max: 'Max',
};
export const TIER_SUFFIX_RE = /-(none|low|medium|high|xhigh|max)$/i;
const TIER_LABEL_RE = /\s*\((None|Low|Medium|High|Extra High|XHigh|Max)\)\s*$/i;
const EXCLUDED_FAMILIES = new Set(['gpt-oss-120b']);
export function effortRank(tier) {
    const index = EFFORT_ORDER.indexOf(tier.toLowerCase());
    return index === -1 ? EFFORT_ORDER.length : index;
}
export function parseAgyModels(text) {
    const out = [];
    const seen = new Set();
    for (const line of text.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed)
            continue;
        const tab = trimmed.indexOf('\t');
        const id = (tab === -1 ? trimmed : trimmed.slice(0, tab)).trim();
        const name = (tab === -1 ? '' : trimmed.slice(tab + 1)).trim();
        if (!id || seen.has(id))
            continue;
        seen.add(id);
        out.push({ id, name: name || id });
    }
    return out;
}
/**
 * 把 `agy models` 档位化的原始行（如 `claude-opus-5-5-high`、`gemini-4-hydrogen-xhigh`）
 * 折叠成家族行，并保留每个家族实际声明的档位清单（供 `CatalogStore` 精准按模型暴露档位）。
 */
export function foldCliModelFamilies(rows) {
    const byFamily = new Map();
    for (const row of rows) {
        const tierMatch = TIER_SUFFIX_RE.exec(row.id);
        const familyId = tierMatch ? row.id.slice(0, tierMatch.index) : row.id;
        if (EXCLUDED_FAMILIES.has(familyId.toLowerCase()))
            continue;
        let entry = byFamily.get(familyId);
        if (!entry) {
            const cleanName = row.name.replace(TIER_LABEL_RE, '').trim() || familyId;
            entry = { id: familyId, name: cleanName, tiers: new Set() };
            byFamily.set(familyId, entry);
        }
        if (tierMatch?.[1])
            entry.tiers.add(tierMatch[1].toLowerCase());
    }
    return [...byFamily.values()].map((entry) => ({
        id: entry.id,
        name: entry.name,
        tiers: [...entry.tiers].sort((a, b) => effortRank(a) - effortRank(b)),
    }));
}
//# sourceMappingURL=model-families.js.map