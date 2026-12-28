import type { SubprocessRuntime } from '@deepseek-ai/dsh-subprocess';
import type { ResolvedAccount } from '../accounts/types.js';
import type { AgentLinkHandlers } from '../protocol/agent-link.js';
import { AGY_CLIENT_CAPABILITIES, AgentLink } from '../protocol/agent-link.js';
import type { AntigravityHostConfig } from '../settings.js';
import { type SubprocessOtelEnvConfig } from './process-env.js';
export { AGY_CLIENT_CAPABILITIES };
export interface AcpRuntimeLog {
    info(message: string): void;
    warn?(message: string, error?: unknown): void;
}
export interface AcpRuntimeManagerOptions {
    subprocess: SubprocessRuntime;
    readConfig: () => AntigravityHostConfig;
    resolveAccount: () => ResolvedAccount;
    /** 插件缓存根目录（用于存放托管最小 CustomAgent 配置，绝不写入用户工作区）。 */
    cacheDir?: string;
    /** 仅测试或显式关闭托管 CustomAgent 时设为 true。 */
    disableManagedAgent?: boolean;
    /** 仅测试或显式关闭 CLI 设置隔离（`--cli_dir_name`）时设为 true。 */
    disableIsolatedCliSettings?: boolean;
    /** 判断指定链路是否仍有在途对话；切换账号时用于保护旧链路优雅排空。 */
    isLinkBusy?: (link: AgentLink) => boolean;
    /** 启动受管 ACP 进程前准备本地 loopback OTel `/v1/traces` 接收端点（失败时降级省略，不阻塞启动）。 */
    resolveOtelConfig?: () => Promise<SubprocessOtelEnvConfig | undefined>;
    log?: AcpRuntimeLog;
    /** 仅测试覆写：检查 Windows Low 完整性。 */
    checkLowIntegrity?: (executable: string) => Promise<boolean>;
}
export declare class AcpRuntimeManager implements AsyncDisposable {
    #private;
    constructor(options: AcpRuntimeManagerOptions);
    get retiredCount(): number;
    /** 获取当前账号对应的可用 `AgentLink`（按需冷启动，同账号并发调用汇聚到同一次启动）。 */
    getLink(handlers: AgentLinkHandlers, signal?: AbortSignal): Promise<AgentLink>;
    /** 账号变更或重新登录后调用：立即将旧账号链路转入排空队列，空闲即回收。 */
    retireIfAccountChanged(): Promise<void>;
    /**
     * 替换或删除隔离账号目录前调用（Windows 句柄释放，P1 #12）：
     * 退位属于 `accountId` 的当前/在途启动进程，并真正等待全部空闲及正在回收中的该账号进程退出。
     */
    retireForAccount(accountId: string): Promise<void>;
    /** 热修改 `proxyUrl`、托管工具开关或自动压缩阈值后调用：将旧配置的共享进程优雅排空，新回合按新配置冷启动。 */
    retireIfRuntimeConfigChanged(): Promise<void>;
    /** 热修改 `proxyUrl` 后调用（兼容别名，等价于 `retireIfRuntimeConfigChanged`）。 */
    retireIfProxyChanged(): Promise<void>;
    /**
     * 优雅退位指定链路（如检测到常驻 ACP 进程模型目录残缺时）：
     * - 仅当 `link` 仍是当前活跃链路时将其移入 `#retired`，不中断同一进程上其它在途并发对话；
     * - 对同一污染链路的并发调用天然幂等，后续 `getLink()` 共享单飞冷启新进程；
     * - 空闲时立即经 `drainRetired()` 回收，繁忙时待其它回合结束由 `onLinkIdle` 回收。
     */
    retireLink(link: AgentLink): Promise<boolean>;
    /** 排空已退位且不再繁忙的旧账号链路（在回合结束或切账号时触发）。 */
    drainRetired(): Promise<void>;
    /** 回收指定链路及其受管进程；旧链接调用不能误伤后来者。 */
    recycle(link: AgentLink): Promise<void>;
    /** 插件卸载清理闭环：先切断链路/进程，再等待全部在途启动收尾，最后释放全部临时目录。 */
    dispose(): Promise<void>;
    [Symbol.asyncDispose](): Promise<void>;
}
