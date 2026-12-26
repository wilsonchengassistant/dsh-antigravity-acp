export declare const CACHE_SUBPATH: readonly ["cache", "antigravity-acp"];
export declare const AGY_BINARY_ERROR: {
    readonly BINARY_MISSING: "AGY_BINARY_MISSING";
    readonly LOW_INTEGRITY: "AGY_BINARY_LOW_INTEGRITY";
};
export declare class AgyBinaryError extends Error {
    readonly code: string;
    constructor(code: string, message: string, options?: {
        cause?: unknown;
    });
}
export declare function agyCliCandidates(env?: Readonly<Record<string, string | undefined>>, home?: string, explicitPath?: string, platform?: NodeJS.Platform): readonly string[];
export interface ResolveAgentArgsOptions {
    /** 可选：挂载插件托管的最小 CustomAgent（用户未显式传 `--agent` 时自动附加 `--add-dir` 与 `--agent`）。 */
    managedAgent?: {
        readonly rootDir: string;
        readonly agentName: string;
    };
    /**
     * 可选：把 `agy acp` 的 CLI 设置目录重定向到插件托管的隔离子目录
     * （屏蔽用户 `settings.json` 的 `permissions` / `toolPermission` 权限旁路，见 docs/claims.md #64）。
     * 需配合 `ensureIsolatedCliSettings` 先落盘隔离副本；未提供时不下发该 flag。
     */
    isolatedCliDir?: {
        readonly dirName: string;
    };
}
/**
 * 构造 `agy acp` 启动参数：
 * - 若 `extraArgs` 首位已是 `acp` 则不重复拼接；
 * - 默认追加 `--disable-telemetry` 与 `--include-default-customizations=false`
 *   （关闭后台遥测与 Antigravity 内置 skill/定制注入，释放 customization 预算并避免提示词冲突）；
 * - 当提供 `options.managedAgent` 且用户未显式传入 `--agent` 时，自动附加
 *   `--add-dir <rootDir> --agent <agentName>` 以启用 `excludeDefaultComponents: true` 裁剪；
 * - 当提供 `options.isolatedCliDir` 且用户未显式传入 `--cli_dir_name` 时，附加
 *   `--cli_dir_name <dirName>` 以隔离 CLI 设置（`agy 1.5.30+`）；
 * - 若用户在 `extraArgs` 中已显式指定同名 flag，则尊重用户配置不覆盖。
 */
export declare function resolveAgentArgs(extraArgs?: readonly string[], options?: ResolveAgentArgsOptions): string[];
/** 数据缓存目录（模型目录缓存、会话映射等非可执行文件）。 */
export declare function resolveCacheDir(env?: Readonly<Record<string, string | undefined>>, home?: string): string;
export interface RuntimeDirectory {
    root: string;
    tmpDir: string;
}
export declare function createRuntimeDirectory(baseDir?: string): Promise<RuntimeDirectory>;
export declare function releaseRuntimeDirectory(directory: RuntimeDirectory): Promise<void>;
export interface AgentBinaryResolution {
    executablePath: string;
    source: 'config' | 'cli';
}
export interface AgentBinaryOptions {
    cliPath?: string;
    env?: Readonly<Record<string, string | undefined>>;
    home?: string;
    platform?: NodeJS.Platform;
}
export declare function ensureAgentBinary(options?: AgentBinaryOptions): Promise<AgentBinaryResolution>;
