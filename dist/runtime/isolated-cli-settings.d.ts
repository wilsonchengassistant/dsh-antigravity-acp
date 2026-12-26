/** 插件托管的 CLI 设置子目录名（传给 `--cli_dir_name`）。 */
export declare const MANAGED_CLI_DIR_NAME = "dsh-bridge";
/** `agy` 默认 app data 目录名（与 `agy-paths.ts` 的 `APP_DATA_DIR_NAME` 一致）。 */
export declare const DEFAULT_APP_DATA_DIR_NAME = "antigravity-cli";
/**
 * 必须从隔离副本中剔除的字段：二者都能让 `agy` 跳过 `session/request_permission`，
 * 使插件的权限闸门失效。剔除后 `agy` 回落到默认 `toolPermission=request-review`。
 */
export declare const STRIPPED_SETTINGS_KEYS: readonly ["permissions", "toolPermission"];
export declare const MAX_SOURCE_SETTINGS_BYTES = 1048576;
export interface ManagedCliSettingsPaths {
    /** 用户原始 `settings.json`（只读）。 */
    readonly sourcePath: string;
    /** 插件托管的隔离副本。 */
    readonly targetPath: string;
    readonly cliDirName: string;
}
export interface EnsureIsolatedCliSettingsInput {
    /** 账号 HOME（系统账号为 `homedir()`，隔离账号为 `<accountDir>`）。 */
    readonly accountHome: string;
    /** 覆盖 `.gemini`（对应 `--gemini-dir`）；缺省 `<accountHome>/.gemini`。 */
    readonly geminiDir?: string | undefined;
    /** 覆盖 app data 目录名（对应 `--app-data-dir`）；缺省 `antigravity-cli`。 */
    readonly appDataDir?: string | undefined;
    readonly cliDirName?: string | undefined;
}
export interface IsolatedCliSettingsResult extends ManagedCliSettingsPaths {
    /** 实际从副本中剔除的字段名（源文件中存在且被移除）。 */
    readonly strippedKeys: readonly string[];
    /** 源文件是否存在且可解析为 JSON 对象。 */
    readonly sourceReadable: boolean;
    /** 隔离副本内容是否发生变更（幂等写入时为 false）。 */
    readonly changed: boolean;
}
/** 解析托管 CLI 设置目录的源/目标路径。 */
export declare function resolveManagedCliSettingsPaths(input: EnsureIsolatedCliSettingsInput): ManagedCliSettingsPaths;
/**
 * 从用户 `settings.json` 文本构造隔离副本文本。
 *
 * - 源不可读 / 非 JSON 对象 / 超限时返回 `{}`（fail-closed：宁可不带任何设置，也不放行权限旁路）；
 * - 保留其余全部字段（如 `trustedWorkspaces`、`customModels`、`auth`），仅剔除 `STRIPPED_SETTINGS_KEYS`。
 */
export declare function buildIsolatedSettingsText(sourceText: string | undefined): {
    readonly text: string;
    readonly strippedKeys: readonly string[];
    readonly sourceReadable: boolean;
};
/**
 * 幂等准备插件托管的隔离 CLI 设置：读取用户 `settings.json`（只读），
 * 剔除权限相关字段后写入 `<appDataDir>/<cliDirName>/settings.json`。
 *
 * 写入失败会抛出，由调用方阻断启动——否则 `agy` 会读到一份缺失或不存在的隔离设置，
 * 行为取决于版本，可能静默回落到用户原设置而重新打开权限旁路。
 */
export declare function ensureIsolatedCliSettings(input: EnsureIsolatedCliSettingsInput): Promise<IsolatedCliSettingsResult>;
/**
 * 从 `extraArgs` 中解析 `--gemini-dir` / `--app-data-dir` / `--cli_dir_name` 覆盖值（同时支持
 * `--flag value` 与 `--flag=value` 两种写法），使隔离副本与 `agy` 实际读取位置一致。
 *
 * 遇到 `--` 立即停止解析；消费 `--flag value` 后跳过 value 本身；取最后一次出现，
 * 与 Go `flag` 包语义一致。
 */
export declare function readCliDirOverrides(extraArgs: readonly string[] | undefined): {
    readonly geminiDir?: string;
    readonly appDataDir?: string;
    readonly cliDirName?: string;
};
