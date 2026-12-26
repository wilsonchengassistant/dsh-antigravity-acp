/**
 * 从用户输入提取 refresh_token：支持裸 token 字符串、`refresh_token=...` 键值行，
 * 以及包含 `refresh_token` / `refreshToken`（含嵌套 `token.{...}`）的 JSON 文本。
 */
export declare function extractRefreshTokenInput(raw: string): string;
