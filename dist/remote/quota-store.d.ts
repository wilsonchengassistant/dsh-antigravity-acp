import type { AccountsManager } from '../accounts/manager.js';
import { type CliRun } from '../runtime/agy-cli.js';
import { type QuotaSnapshot, type ReadQuotaRequest } from '../shared/rpc-contract.js';
export interface QuotaStoreOptions {
    readonly accounts: AccountsManager;
    readonly resolveCli?: () => {
        run: CliRun;
        cliPath: string;
    } | undefined;
    readonly readPlanName?: (accountId: string) => string | undefined;
    readonly cacheDir?: string;
    readonly onQuotaUpdated?: (accountId: string, snapshot: QuotaSnapshot) => void;
    readonly now?: () => number;
    readonly log?: {
        info(message: string): void;
        warn(message: string, error?: unknown): void;
    };
}
export declare class QuotaStore {
    #private;
    constructor(options: QuotaStoreOptions);
    /** 读取指定或当前活跃账号额度（`mode: 'swr'` 毫秒级非阻塞返回 + 后台刷新推送；默认 `'sync'`）。 */
    read(request?: ReadQuotaRequest): Promise<QuotaSnapshot>;
    /** 清理指定账号（或全部）缓存并中止其在途后台刷新，防止重登/删除后回写旧快照。 */
    invalidate(accountId?: string): void;
    /** 卸载清理：立即中止所有在途 `agy usage --json` 子进程。 */
    dispose(): void;
}
