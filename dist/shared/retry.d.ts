export declare function isAlreadyRegisteredError(error: unknown): boolean;
export interface ConflictRetryOptions<THandle> {
    /** 执行单次注册/挂载尝试；返回释放句柄。 */
    attempt: (isInitial: boolean) => THandle | Promise<THandle>;
    /** 释放已获取的句柄（或延迟释放已卸载后的迟到成功）。 */
    release: (handle: THandle) => void | Promise<void>;
    intervalMs: number;
    maxAttempts: number;
    /** Node 环境下可调用 `timer.unref?.()`，避免阻止进程退出。 */
    unrefTimer?: boolean;
    onFirstConflict?: (error: unknown) => void;
    onExhausted?: (error: unknown) => void;
    onFatal?: (error: unknown, isInitial: boolean) => void;
}
/**
 * 针对 HMR 重载期间短暂出现的 `already registered` 冲突执行有界退避重试。
 * 返回幂等清理函数，负责取消定时器并在句柄就绪时释放。
 */
export declare function startConflictRetry<THandle>(options: ConflictRetryOptions<THandle>): () => void | Promise<void>;
