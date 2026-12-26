export interface AtomicWriteOptions {
    /** 文件权限（默认 0o600）。 */
    mode?: number;
    /** 父目录权限（默认 0o700）。 */
    dirMode?: number;
    /** 是否在 rename 前执行 fsync（默认 true，降低掉电零字节截断风险）。 */
    fsync?: boolean;
}
export interface RenameRetryOptions {
    /** 目标平台（默认 `process.platform`，测试可覆盖）。 */
    platform?: NodeJS.Platform;
    /** 底层 rename 实现（默认 `node:fs/promises.rename`，测试可注入）。 */
    renameImpl?: (from: string, to: string) => Promise<void>;
    /** 最大重试次数（默认 4）。 */
    retries?: number;
    /** 线性退避基准时长（毫秒，默认 25）。 */
    baseDelayMs?: number;
}
/** 异步原子重命名：Windows 命中 `EPERM`/`EBUSY`/`EACCES`（常见于杀软扫描或短锁）时做有限次线性退避重试。 */
export declare function renameWithRetry(from: string, to: string, options?: RenameRetryOptions): Promise<void>;
/** 异步原子写入文本或二进制数据。 */
export declare function writeAtomicFile(filePath: string, data: string | Uint8Array, modeOrOptions?: number | AtomicWriteOptions): Promise<void>;
/** 异步原子写文本文件（默认 0600 权限，父目录 0700）。 */
export declare function writeAtomicText(filePath: string, content: string, modeOrOptions?: number | AtomicWriteOptions): Promise<void>;
/** 异步原子写 JSON 文件（格式化 + 尾换行）。 */
export declare function writeAtomicJson(filePath: string, payload: unknown, modeOrOptions?: number | AtomicWriteOptions): Promise<void>;
/** 仅当文件内容变化或不存在时才执行原子写入；返回是否实际发生了写入。 */
export declare function writeAtomicIfChanged(filePath: string, content: string, modeOrOptions?: number | AtomicWriteOptions): Promise<boolean>;
/** 同步原子写 JSON 文件（带 `ownsTemp` 保护、fsync 与 Windows rename 重试）。 */
export declare function writeAtomicJsonSync(filePath: string, payload: unknown, modeOrOptions?: number | AtomicWriteOptions): void;
