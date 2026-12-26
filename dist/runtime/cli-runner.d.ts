import type { SubprocessRuntime } from '@deepseek-ai/dsh-subprocess';
import type { ProxySettings } from './proxy.js';
export interface CliRunResult {
    exitCode: number | null;
    stdout: string;
    stderr: string;
}
export interface CliRunRequest {
    argv: readonly string[];
    timeoutMs?: number;
    homeDir?: string;
    signal?: AbortSignal;
}
export type CliRun = (request: CliRunRequest) => Promise<CliRunResult>;
export declare const AGY_CLI_TIMEOUT_MS = 45000;
export type AgyCliErrorCode = 'cli-missing' | 'cli-failed' | 'cli-bad-output' | 'auth-required';
export declare class AgyCliError extends Error {
    readonly code: AgyCliErrorCode;
    constructor(code: AgyCliErrorCode, message: string);
}
/** 统一的官方 `agy` CLI 未登录 / 登录态失效输出匹配模式。 */
export declare const CLI_AUTH_FAILURE_RE: RegExp;
export declare function createSubprocessCliRun(subprocess: SubprocessRuntime, readProxy?: () => ProxySettings | undefined): CliRun;
