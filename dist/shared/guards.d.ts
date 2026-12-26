/**
 * 零 Node 依赖的基础运行时类型守卫与通用微工具（Host 与 Web Client 共用）。
 */
export declare function isRecord(value: unknown): value is Record<string, unknown>;
export declare function asRecord(value: unknown): Record<string, unknown> | undefined;
/** 仅接受非负安全整数（或纯十进制整数字符串），拒绝小数与负数。 */
export declare function asNonNegativeInt(value: unknown): number | undefined;
export declare function errorMessage(error: unknown): string;
export declare function accountKeyOf(account?: {
    readonly id?: string;
    readonly revision?: number;
}): string;
