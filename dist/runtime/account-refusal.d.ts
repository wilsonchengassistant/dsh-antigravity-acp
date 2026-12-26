/**
 * Google 账号拒绝分类与二次验证链接白名单提取（零 IO 纯函数）。
 */
import type { QuotaSnapshot } from '../shared/rpc-contract.js';
export interface AgyAccountRefusal {
    readonly kind: 'verification-required' | 'license-refused' | 'account-disabled';
    readonly code: 'verification-required' | 'request-failed';
    readonly message: string;
    readonly verificationUrl?: string;
}
/**
 * 从 `agy usage` 等错误报告中提取 Google 账号二次验证链接（VALIDATION_REQUIRED）。
 * 先反转义 JSON/HTML 中的 `\u0026` / `&amp;`，再执行严格白名单校验：
 * 仅接受 `https://accounts.google.com/v3/signin/continue?...` 且 `continue`
 * 参数精确指向 `developers.google.com/gemini-code-assist/auth/auth_success_gemini` 的链接，
 * 绝不透传其它来源 URL。
 */
export declare function extractVerificationUrl(text: string): string | undefined;
/**
 * 识别官方 `agy` 明确返回的三类 Google 账号拒绝：
 * - `verification-required`（403 VALIDATION_REQUIRED，含带/不带验证链接及裸行 `⚠ Verification Required`）
 * - `license-refused`（403 #3501 无产品授权）
 * - `account-disabled`（账号访问已被 Google 停用）
 */
export declare function classifyAgyAccountRefusal(text: string): AgyAccountRefusal | undefined;
/** 将结构化账号拒绝结果转换为额度错误快照。 */
export declare function refusalToQuotaError(refusal: AgyAccountRefusal, updatedAt?: string): QuotaSnapshot;
