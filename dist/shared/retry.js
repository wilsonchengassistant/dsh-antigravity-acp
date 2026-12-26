/**
 * 零 Node 依赖的共享重试原语（Host Typert 注册与 Client `$mount` 共用）。
 */
import { errorMessage } from './guards.js';
export function isAlreadyRegisteredError(error) {
    return /already registered|already mounted|conflicts with an existing remote namespace/i.test(errorMessage(error));
}
/**
 * 针对 HMR 重载期间短暂出现的 `already registered` 冲突执行有界退避重试。
 * 返回幂等清理函数，负责取消定时器并在句柄就绪时释放。
 */
export function startConflictRetry(options) {
    let disposed = false;
    let handle;
    let timer;
    let attempts = 0;
    const scheduleNext = (error) => {
        attempts += 1;
        if (attempts === 1)
            options.onFirstConflict?.(error);
        if (attempts >= options.maxAttempts) {
            options.onExhausted?.(error);
            return;
        }
        timer = setTimeout(() => {
            void run(false);
        }, options.intervalMs);
        if (options.unrefTimer && typeof timer === 'object' && timer !== null && 'unref' in timer) {
            ;
            timer.unref?.();
        }
    };
    const run = (isInitial) => {
        timer = undefined;
        if (disposed || handle !== undefined)
            return;
        let outcome;
        try {
            outcome = options.attempt(isInitial);
        }
        catch (error) {
            if (disposed)
                return;
            if (isAlreadyRegisteredError(error)) {
                scheduleNext(error);
                return;
            }
            options.onFatal?.(error, isInitial);
            if (isInitial)
                throw error;
            return;
        }
        const isThenable = outcome !== null &&
            (typeof outcome === 'object' || typeof outcome === 'function') &&
            'then' in outcome &&
            typeof outcome.then === 'function';
        if (!isThenable) {
            handle = outcome;
            return;
        }
        void Promise.resolve(outcome).then((resolved) => {
            if (disposed) {
                void Promise.resolve(options.release(resolved)).catch(() => undefined);
                return;
            }
            handle = resolved;
        }, (error) => {
            if (disposed)
                return;
            if (isAlreadyRegisteredError(error)) {
                scheduleNext(error);
                return;
            }
            options.onFatal?.(error, isInitial);
        });
    };
    run(true);
    return () => {
        disposed = true;
        if (timer !== undefined) {
            clearTimeout(timer);
            timer = undefined;
        }
        const current = handle;
        handle = undefined;
        if (current !== undefined)
            return options.release(current);
        return undefined;
    };
}
//# sourceMappingURL=retry.js.map