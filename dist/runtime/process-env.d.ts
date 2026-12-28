import type { ProxySettings } from './proxy.js';
/**
 * `agy 1.5.32+` 在 ACP `prepareTurnRequest` 中接入了 `AGY_CLI_AUTO_COMPACT_OVERRIDE`（见 docs/claims.md #68）：
 * 支持 token 数、K/M 简写或百分比（如 `700000` / `800K` / `80%`）。插件默认下发 `256K`，
 * 可在设置页「连接与高级」中修改；下发 `100%` 时上游 `ClampCheckpointConfigForModelInfo` 会按当前模型
 * 自动裁剪至 `contextWindow - maxOutputTokens`（Gemini 4 系列 786,432 / Claude 5.5 系列 872,000 /
 * Orchestrator Argon 983,040），解除默认 512K 硬切。
 */
export declare const DEFAULT_ACP_AUTO_COMPACT_OVERRIDE = "256K";
/** 结构兼容 `OtelBridgeConfig`，避免 `runtime -> bridge` 反向依赖。 */
export interface SubprocessOtelEnvConfig {
    readonly endpoint: string;
    readonly token: string;
    readonly authHeader?: string;
}
export declare function isolatedHomeEnv(homeDir: string, platform?: NodeJS.Platform): Record<string, string>;
export interface SubprocessEnvOptions {
    /** 可选：追加到 PATH 前部的二进制目录（ACP server sibling 依赖）。 */
    binaryDir?: string;
    /** 可选：覆盖 TEMP/TMP/TMPDIR（为受管官方 `agy` 子进程提供独立可写临时目录）。 */
    tmpDir?: string;
    /** 可选：隔离账号 HOME（同时开启 `AGY_CLI_FORCE_FILE_TOKEN_STORAGE=1`）。 */
    homeDir?: string;
    /** 可选：显式强制文件凭据存储（用于配合 `--gemini-dir` 隔离而不改 HOME）。 */
    forceFileTokenStorage?: boolean;
    /** 可选：关闭官方 CLI 后台自动更新检查（全平台生效）。 */
    disableAutoUpdate?: boolean;
    /** 可选：覆写 `agy acp` 1.5.32+ 的 `AGY_CLI_AUTO_COMPACT_OVERRIDE`（如 `'256K'` / `'800K'` / `'80%'`）。 */
    autoCompactOverride?: string | undefined;
    /** 可选：显式代理配置；未传时继承 parent 中的代理环境。 */
    proxy?: ProxySettings | undefined;
    /** 可选：本地 loopback OTel `/v1/traces` 接收配置（结构兼容，仅 ACP server 进程启用）。 */
    otel?: SubprocessOtelEnvConfig | undefined;
    /** 可选：调用方显式附加或覆写的环境变量（支持 `undefined` 墓碑）。 */
    extraEnv?: Readonly<Record<string, string | undefined>>;
    parent?: Readonly<Record<string, string | undefined>>;
    platform?: NodeJS.Platform;
}
export declare function buildSubprocessEnv(options?: SubprocessEnvOptions): NodeJS.ProcessEnv;
