/**
 * 诊断文本脱敏（纯函数，无 IO）。
 *
 * 为什么需要：官方 `agy` CLI / ACP 进程可能把完整的 Google OAuth 授权 URL、
 * 凭据头或令牌片段打印到 stderr / 错误文本中（含 `state`、`code_challenge`、
 * `code_verifier`、`code`、Bearer/Basic/OTel 令牌等）。宿主收集 stderr 后会拼接进
 * 错误消息并进入日志与 UI，因此需要在截断与输出前先做结构化脱敏。
 *
 * 策略：只做**结构化、可证明**的替换，不做关键词猜测：
 * 1. URL userinfo（`scheme://user:pass@host`，兼容密码含 `@`）→ `scheme://***@`；
 * 2. JSON/Python 字典形式的敏感字段 → `"***"`；
 * 3. URL query 中命中敏感键名的参数值（含 `&amp;` 与 `\u0026` 转义）→ `***`；
 * 4. `Bearer <token>` / `Basic <token>` 形态的凭据头 → `Bearer ***` / `Basic ***`；
 * 5. 不在 URL 里的敏感裸键值对（不含 `code`，避免误伤 `exit code: 1` / `code=EPERM`）→ `***`；
 * 6. 裸高熵凭据字面量（Google `ya29.*`、`1//*`、`AIza*` 与三段式 JWT）→ `***`。
 *
 * 刻意不做：不删除整行（保留诊断上下文）；不猜测泛化键名（如 `key`）或裸 `code`，
 * 避免误伤正常错误日志。
 */
/** 对任意文本做脱敏。空值与空串原样返回，便于直接包在模板字符串里。 */
export declare function redactSensitiveText(text: string | undefined | null): string;
