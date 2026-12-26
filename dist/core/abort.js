/**
 * 统一的 AbortSignal 辅助原语：保留 `signal.reason` 作为 `cause`，
 * 并对已中止的信号走零监听快速路径（同时吞掉原 promise 的迟到拒绝防 unhandledRejection）。
 */
import { LlmError } from '@deepseek-ai/dsh-llm';
/** 对齐 DSH 0.3.0 内置 `ABORTED` 故障码，使 `dsh-llm` 统一按取消态收尾。 */
export const AGY_ABORTED_CODE = 'ABORTED';
export function createDomAbortError(signal, message) {
    const error = new DOMException(message, 'AbortError');
    if (signal.reason !== undefined) {
        try {
            ;
            error.cause = signal.reason;
        }
        catch {
            // 某些宿主环境 DOMException.cause 只读，忽略
        }
    }
    return error;
}
export function createLlmAbortError(signal, message = 'Antigravity ACP 请求已取消') {
    return new LlmError(message, AGY_ABORTED_CODE, signal?.reason !== undefined ? { cause: signal.reason } : undefined);
}
export function throwIfAborted(signal, message = 'Antigravity ACP 请求已取消', createError = createLlmAbortError) {
    if (signal?.aborted)
        throw createError(signal, message);
}
/**
 * 等待一个 promise，允许调用方通过 signal 提前中止等待；
 * 预中止时直接拒绝，并挂载空 catch 防止后台原 promise 触发 unhandledRejection。
 */
export function withAbort(pending, signal, message = 'Antigravity ACP 请求已取消', createError = createLlmAbortError) {
    if (!signal)
        return pending;
    if (signal.aborted) {
        void pending.catch(() => undefined);
        return Promise.reject(createError(signal, message));
    }
    return new Promise((resolve, reject) => {
        const cleanup = () => signal.removeEventListener('abort', onAbort);
        const onAbort = () => {
            cleanup();
            reject(createError(signal, message));
        };
        signal.addEventListener('abort', onAbort, { once: true });
        pending.then((value) => {
            cleanup();
            resolve(value);
        }, (error) => {
            cleanup();
            reject(error);
        });
    });
}
//# sourceMappingURL=abort.js.map