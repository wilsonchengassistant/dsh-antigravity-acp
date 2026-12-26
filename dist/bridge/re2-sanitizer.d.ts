/**
 * ECMA-262 正则到 Go RE2 兼容正则的保守转写器（纯函数，无 IO）。
 *
 * `agy` 服务端使用 Go RE2 编译 MCP 工具的 JSON Schema `pattern` / `patternProperties`，
 * 任意一条不合法的 RE2 正则都会导致整轮 building toolbox 失败；无法安全表达时返回 `undefined`，
 * 由调用方降级为自然语言 description 提示。
 */
/**
 * 将 ECMA-262 正则改写为 Go RE2 兼容正则；无法安全表达时返回 `undefined`。
 */
export declare function sanitizeRe2Pattern(source: string): string | undefined;
