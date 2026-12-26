/** 单一显式会话生命周期状态视图（从兼容的持久化标志位归一化派生）。 */
export type SessionStatus = 'active' | 'cancelled' | 'in-flight' | 'reset-pending';
export declare function sessionStatusOf(entry: Pick<SessionMapEntry, 'resetPending' | 'inFlight' | 'cancelled'>): SessionStatus;
export interface SessionMapEntry {
    sessionId: string;
    cwd: string;
    sentCount: number;
    sentHash: string;
    /** 非 developer 对话主干的已发送条数（用于在历史 developer 快照退休后仍原位复用/resume）。 */
    coreSentCount?: number;
    /** 非 developer 对话主干的前缀哈希。 */
    coreSentHash?: string;
    /** 非 developer 对话主干的耐裁剪骨架前缀哈希（用于跨进程 resume 识别工具结果裁剪与图片 offload）。 */
    coreSkeletonHash?: string;
    /** 已发送的 developer 消息短指纹序列（按发送顺序，用于识别纯退休与原地改写/中插）。 */
    sentDeveloperDigests?: readonly string[];
    outputHash: string;
    /** 完整路由指纹（provider / 模型 / 思考档位 / system）。 */
    route: string;
    /** 去掉思考档位的路由指纹：档位是可运行时调整的旋钮，只变它不该判定会话报废。 */
    routeBase?: string;
    /** 去掉模型与思考档位的路由指纹（仅 provider / system）：用于区分同 provider 切模型与系统提示变化。 */
    routeSystem?: string;
    routeVersion: number;
    /** 建立该 ACP 会话时所属的账号 ID；切账号时走 `reset-fresh` 而非跨账号 resume。 */
    accountId?: string;
    updatedAt: number;
    /** 最近一次观测到的上下文前缀 token 水位（供跨进程 resume / fork 在热缓存窗口内延续基线）。 */
    lastContextTokens?: number;
    /** 历史各轮回复的 `outputHash -> ACP messageId`（`agy 1.5.28+` 用于 `_meta.jetbrains.air.fork` 精确逐轮分叉）。 */
    turnMessageIds?: Record<string, string>;
    cancelled?: boolean;
    /** prompt 已发出但尚未正常收尾（用于崩溃/重启或取消超时后安全 `reset-fresh`，避免复用脏会话也避免误报无映射）。 */
    inFlight?: boolean;
    /**
     * 已决定重建（`reset-fresh`）或远端明确返回 `-32002`（会话已失效），等待下一轮开新会话覆写。
     * 保留磁盘占位而非提前删除条目，防止 `openNew()` 瞬态失败或 `-32002` 后发生进程重启 / 插件重载，
     * 导致永久锁死为 `AGY_SESSION_UNRECOVERABLE`（Issue #23）。
     */
    resetPending?: boolean;
}
export declare const SESSION_MAP_FORMAT = 3;
export declare const SESSION_MAP_MAX_ENTRIES = 500;
export declare const SESSION_MAP_TTL_MS: number;
export interface SessionMapPruneOptions {
    maxEntries?: number;
    ttlMs?: number;
    now?: number;
}
/** 按 updatedAt 降序裁剪会话映射：移除超过 TTL 的陈旧条目，并限制最大保留条数。 */
export declare function pruneSessionMap(entries: Record<string, SessionMapEntry>, options?: SessionMapPruneOptions): Record<string, SessionMapEntry>;
export declare function readSessionMap(cacheDir: string): Promise<Record<string, SessionMapEntry>>;
export interface SessionStoreBackend {
    load(): Promise<Record<string, SessionMapEntry>>;
    save(entries: Record<string, SessionMapEntry>, deletedKeys?: ReadonlySet<string>): Promise<void> | void;
    onError?(): void;
}
export declare class SessionStore implements AsyncDisposable {
    #private;
    private readonly backend;
    constructor(backend: SessionStoreBackend);
    get(key: string): Promise<SessionMapEntry | undefined>;
    /** 读取内存中已加载的条目快照（不触发磁盘加载）；供已初始化后的同步状态更新路径使用。 */
    peek(key: string): SessionMapEntry | undefined;
    set(key: string, entry: SessionMapEntry): void;
    delete(key: string): void;
    flush(): Promise<void>;
    close(): Promise<void>;
    [Symbol.asyncDispose](): Promise<void>;
}
export declare function createFileSessionStore(cacheDir: string, onError?: () => void, options?: SessionMapPruneOptions): SessionStore;
