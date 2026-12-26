/**
 * 统一的 AbortSignal 辅助原语：保留 `signal.reason` 作为 `cause`，
 * 并对已中止的信号走零监听快速路径（同时吞掉原 promise 的迟到拒绝防 unhandledRejection）。
 */
import { LlmError } from '@deepseek-ai/dsh-llm';
/** 对齐 DSH 0.3.0 内置 `ABORTED` 故障码，使 `dsh-llm` 统一按取消态收尾。 */
export declare const AGY_ABORTED_CODE: "ABORTED";
export type AbortErrorFactory = (signal: AbortSignal, message: string) => Error;
export declare function createDomAbortError(signal: AbortSignal, message: string): Error;
export declare function createLlmAbortError(signal: AbortSignal | undefined, message?: string): LlmError;
export declare function throwIfAborted(signal?: AbortSignal, message?: string, createError?: AbortErrorFactory): void;
/**
 * 等待一个 promise，允许调用方通过 signal 提前中止等待；
 * 预中止时直接拒绝，并挂载空 catch 防止后台原 promise 触发 unhandledRejection。
 */
export declare function withAbort<T>(pending: Promise<T>, signal?: AbortSignal, message?: string, createError?: AbortErrorFactory): Promise<T>;
