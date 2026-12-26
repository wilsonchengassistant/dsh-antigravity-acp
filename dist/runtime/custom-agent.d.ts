export declare const MANAGED_CUSTOM_AGENT_NAME = "dsh-bridge";
export declare const MANAGED_CUSTOM_AGENT_DIRNAME = "managed-agent";
/**
 * 托管 `PreToolUse` hook 超时上限（秒）。
 * `agy 1.5.25+` 起用户/工作区 `PreToolUse` hook 超时或异常将 fail-open 放行，
 * 放宽至 15 秒可在高负载/冷启动/杀软扫描抖动下避免误放行，正常执行仍为几十毫秒即返回。
 */
export declare const MANAGED_PRE_TOOL_HOOK_TIMEOUT_SEC = 15;
export interface ManagedCustomAgentOptions {
    /** 是否在 `dsh-bridge` 中按需暴露原生 `generate_image`（Nano Banana）工具；默认 `false`。 */
    readonly enableNativeImageGeneration?: boolean;
}
export declare function buildManagedCustomAgentMarkdown(options?: ManagedCustomAgentOptions): string;
export declare const MANAGED_CUSTOM_AGENT_MARKDOWN: string;
/** 门控钩子带内拒绝的原生读文件工具（`view_file` 是 `read_file` 的调用别名）。 */
export declare const MANAGED_READ_GATE_TOOLS: readonly ["read_file", "view_file"];
/** 门控钩子读取目标路径的参数名，与 `src/session/media-path-guard.ts` 的字段表一致（由测试钉死，避免 runtime → session 依赖）。 */
export declare const MANAGED_READ_GATE_PATH_FIELDS: readonly ["Path", "path", "file_path", "filePath", "AbsolutePath", "absolute_path"];
/** 门控钩子等待 stdin 时预留的余量：必须早于 agy 的钩子超时作出决定，否则 agy 会按钩子失败 fail-open 放行。 */
export declare const MANAGED_READ_GATE_STDIN_MARGIN_MS = 5000;
/** deny 原因里指向的随会话 MCP 服务名，与 `BRIDGE_MCP_SERVER_NAME` 一致（由测试钉死）。 */
export declare const MANAGED_READ_GATE_BRIDGE_SERVER = "dsh-tools";
/**
 * 生成落盘为 `hooks/force-ask.mjs` 的门控脚本。脚本在 agy 拉起的独立 node 进程里运行，必须自包含
 * （只用 Node 内置模块），下面几个事实在生成时内联，不靠运行时导入：
 * - `MANAGED_READ_GATE_TOOLS` / `MANAGED_READ_GATE_PATH_FIELDS`：拒绝范围与路径参数名；
 * - `MANAGED_PRE_TOOL_HOOK_TIMEOUT_SEC`：agy 的钩子超时，stdin 看门狗必须早于它；
 * - `MANAGED_READ_GATE_BRIDGE_SERVER`：deny 原因里指向的随会话工具。
 *
 * 脚本对 `agy` 载荷的读取保持宽容：认不出 `toolCall` 或路径参数时回落 `force_ask`（插件仍会按原逻辑拒绝）；
 * 认不出会话 id 时，任何 `brain/<id>/` 内符合两种图片白名单形状的路径都交插件裁决，其余路径照样 `deny`。
 */
export declare function buildManagedReadGateHookScript(): string;
/** 落盘为 `<cacheDir>/managed-agent/.agents/hooks/force-ask.mjs` 的门控脚本（见 `buildManagedReadGateHookScript`）。 */
export declare const MANAGED_READ_GATE_HOOK_SCRIPT: string;
export declare const MANAGED_DENY_NATIVE_HOOK_SCRIPT = "process.stdout.write('{\"decision\":\"deny\",\"reason\":\"Native agy tool is disabled in DSH; use DSH session tools instead.\"}\\n')\n";
/**
 * 按目标平台安全引用可执行文件路径用于 hooks.json 的 Shell 命令：
 * - POSIX（非 win32）：单引号包裹并把内部 `'` 转义为 `'\''`，彻底阻断 `$`/反引号/`\`/空格展开；
 * - Windows（win32）：双引号包裹且不把普通路径分隔符 `\` 或 UNC `\\server\share\node.exe` 翻倍，
 *   仅去除控制字符并按 Windows 规则转义引号前及尾部的反斜杠。
 */
export declare function quoteShellExecutable(execPath: string, platform?: NodeJS.Platform): string;
export declare function buildManagedHooksJson(nodeExecutable?: string, platform?: NodeJS.Platform): string;
export interface ManagedCustomAgentProfile {
    /** 传给 `agy acp --add-dir` 的插件托管根目录（绝不落盘到用户项目目录）。 */
    readonly rootDir: string;
    /** 传给 `agy acp --agent` 的自定义 Agent 名称。 */
    readonly agentName: string;
    /** 实际落盘的 `agent.md` 绝对路径。 */
    readonly agentFile: string;
    /** 实际落盘的 `hooks.json` 绝对路径。 */
    readonly hooksFile: string;
    /** 实际落盘的 `force-ask.mjs` 绝对路径。 */
    readonly hookScriptFile: string;
    /** 实际落盘的 `deny-native.mjs` 绝对路径。 */
    readonly denyHookScriptFile: string;
}
/**
 * 幂等准备插件托管的最小 `agent.md` 与 `PreToolUse` 门控钩子（`force-ask.mjs` / `deny-native.mjs`）：
 * - 位于 `<cacheDir>/managed-agent/.agents/` 下（目录权限 0700）；
 * - 若内容已一致则跳过写入，避免多余磁盘 I/O 与 mtime 抖动。
 */
export declare function ensureManagedCustomAgent(cacheDir?: string, nodeExecutable?: string, platform?: NodeJS.Platform, options?: ManagedCustomAgentOptions): Promise<ManagedCustomAgentProfile>;
