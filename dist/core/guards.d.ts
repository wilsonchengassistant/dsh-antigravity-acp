export { accountKeyOf, asNonNegativeInt, asRecord, errorMessage, isRecord } from '../shared/guards.js';
export declare function utf8Bytes(text: string): number;
/**
 * 恒定时间比对令牌；严格拒绝非字符串输入（含数组 header），避免长度/多头旁路。
 */
export declare function timingSafeTokenEqual(expected: string, actual: unknown): boolean;
