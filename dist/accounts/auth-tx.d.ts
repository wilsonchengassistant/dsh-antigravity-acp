import type { AgyInteractiveLoginSession } from './agy-auth-driver.js';
import { type AccountRecord } from './types.js';
export interface AccountsLogger {
    info(message: string): void;
    warn(message: string, error?: unknown): void;
}
export interface LoginTarget {
    readonly kind: 'add' | 'relogin';
    readonly id: string;
    readonly alias?: string;
    readonly staging: string;
    readonly home: string;
}
export type ActiveAuthOp = {
    readonly kind: 'starting';
    readonly target: LoginTarget;
    readonly abort: AbortController;
    cancelled: boolean;
    done?: Promise<void>;
} | {
    readonly kind: 'interactive';
    readonly target: LoginTarget;
    readonly abort: AbortController;
    readonly session: AgyInteractiveLoginSession;
    cancelled: boolean;
    done?: Promise<void>;
} | {
    readonly kind: 'importing';
    readonly target: LoginTarget;
    readonly abort: AbortController;
    cancelled: boolean;
    done?: Promise<void>;
};
export interface PrepareTargetOptions {
    readonly mode: 'add' | 'relogin';
    readonly id?: string;
    readonly alias?: string;
    readonly stagingKind: 'login' | 'rt';
    readonly systemReloginMessage: string;
    readonly baseDir: string;
    readonly accounts: readonly AccountRecord[];
    readonly now: () => number;
    readonly randomId: () => string;
}
export declare function prepareLoginTarget(opts: PrepareTargetOptions): LoginTarget;
/** 取消当前认证事务（触发 `AbortController` 与交互会话终止），返回关联的完成期约（若有）。 */
export declare function abortAuthOp(op: ActiveAuthOp): Promise<void> | undefined;
/**
 * 等待取消中的事务子进程在短窗口内退出后再删除暂存目录，避免子进程仍在写盘时产生 `EBUSY` 竞态；
 * 若底层驱动未响应 signal，则在超时后平滑返回，由事务自身 `finally` 收尾。
 */
export declare function settleAuthOpBounded(done: Promise<void> | undefined, waitMs: number): Promise<boolean>;
export declare function removePathQuietly(path: string | undefined, log?: AccountsLogger): Promise<void>;
export declare function replaceAccountDir(baseDir: string, staging: string, targetHome: string, now: () => number, log?: AccountsLogger): Promise<void>;
export declare function cleanupStagingDirs(baseDir: string, log?: AccountsLogger): void;
