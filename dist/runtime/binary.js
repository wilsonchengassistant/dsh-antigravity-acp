/**
 * 官方 `agy` CLI 定位、启动参数构造与临时运行目录管理。
 *
 * 解析顺序：`config.agyCliPath` → 环境变量 `AGY_CLI_BIN` → `PATH` → 平台默认安装目录。
 * 不执行自动下载，找不到直接报 `AGY_BINARY_MISSING`。
 */
import { constants } from 'node:fs';
import { access, mkdir, mkdtemp, rm, stat } from 'node:fs/promises';
import { homedir as osHomedir, tmpdir } from 'node:os';
import { join, posix, resolve, win32 } from 'node:path';
export const CACHE_SUBPATH = ['cache', 'antigravity-acp'];
export const AGY_BINARY_ERROR = {
    BINARY_MISSING: 'AGY_BINARY_MISSING',
    LOW_INTEGRITY: 'AGY_BINARY_LOW_INTEGRITY',
};
export class AgyBinaryError extends Error {
    code;
    constructor(code, message, options) {
        super(message, options);
        this.code = code;
        this.name = 'AgyBinaryError';
    }
}
export function agyCliCandidates(env = process.env, home = osHomedir(), explicitPath, platform = process.platform) {
    const override = explicitPath?.trim() || env.AGY_CLI_BIN?.trim();
    if (override)
        return [override];
    const paths = platform === 'win32' ? win32 : posix;
    const executable = platform === 'win32' ? 'agy.exe' : 'agy';
    const searchPath = Object.entries(env).find(([key]) => platform === 'win32' ? key.toLowerCase() === 'path' : key === 'PATH')?.[1];
    const fromPath = (searchPath ?? '')
        .split(paths.delimiter)
        .map((entry) => entry.trim().replace(/^"(.*)"$/, '$1'))
        .filter((entry) => paths.isAbsolute(entry))
        .map((entry) => paths.join(entry, executable));
    const localAppData = Object.entries(env)
        .find(([key]) => (platform === 'win32' ? key.toLowerCase() === 'localappdata' : key === 'LOCALAPPDATA'))?.[1]
        ?.trim();
    const defaults = platform === 'win32'
        ? [
            ...(localAppData ? [win32.join(localAppData, 'agy', 'bin', 'agy.exe')] : []),
            win32.join(home, 'AppData', 'Local', 'agy', 'bin', 'agy.exe'),
        ]
        : [posix.join(home, '.local', 'bin', 'agy'), posix.join(home, 'bin', 'agy')];
    return [...new Set([...fromPath, ...defaults])];
}
const DEFAULT_ACP_FLAGS = ['--disable-telemetry', '--include-default-customizations=false'];
function hasFlag(args, names) {
    return args.some((arg) => names.some((name) => arg === name || arg.startsWith(`${name}=`)));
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
export function resolveAgentArgs(extraArgs, options) {
    const extra = extraArgs ?? [];
    const base = extra[0] === 'acp' ? [...extra] : ['acp', ...extra];
    const out = [...base];
    if (!hasFlag(base, ['--disable-telemetry', '--disable_telemetry'])) {
        out.push(DEFAULT_ACP_FLAGS[0]);
    }
    if (!hasFlag(base, ['--include-default-customizations'])) {
        out.push(DEFAULT_ACP_FLAGS[1]);
    }
    if (options?.managedAgent && !hasFlag(base, ['--agent'])) {
        out.push('--add-dir', options.managedAgent.rootDir, '--agent', options.managedAgent.agentName);
    }
    if (options?.isolatedCliDir && !hasFlag(base, ['--cli_dir_name'])) {
        out.push('--cli_dir_name', options.isolatedCliDir.dirName);
    }
    return out;
}
/** 数据缓存目录（模型目录缓存、会话映射等非可执行文件）。 */
export function resolveCacheDir(env = process.env, home = osHomedir()) {
    const dshHome = env.DSH_HOME?.trim() || join(home, '.dsh');
    return join(dshHome, ...CACHE_SUBPATH);
}
export async function createRuntimeDirectory(baseDir = tmpdir()) {
    await mkdir(baseDir, { recursive: true, mode: 0o700 });
    const root = await mkdtemp(join(baseDir, 'agy-acp-run-'));
    const tmpDir = join(root, 'tmp');
    await mkdir(tmpDir, { recursive: true, mode: 0o700 });
    return { root, tmpDir };
}
export async function releaseRuntimeDirectory(directory) {
    await rm(directory.root, { recursive: true, force: true });
}
async function isExecutableFile(path, platform) {
    try {
        const info = await stat(path);
        if (!info.isFile())
            return false;
        if (platform !== 'win32') {
            await access(path, constants.X_OK);
            if ((info.mode & 0o111) === 0)
                return false;
        }
        return true;
    }
    catch {
        return false;
    }
}
export async function ensureAgentBinary(options = {}) {
    const env = options.env ?? process.env;
    const home = options.home ?? osHomedir();
    const platform = options.platform ?? process.platform;
    if (options.cliPath && options.cliPath.trim().length > 0) {
        const candidate = options.cliPath.trim();
        if (!(await isExecutableFile(candidate, platform))) {
            throw new AgyBinaryError(AGY_BINARY_ERROR.BINARY_MISSING, `config.agyCliPath 不存在或不可执行: ${candidate}`);
        }
        return { executablePath: resolve(candidate), source: 'config' };
    }
    for (const candidate of agyCliCandidates(env, home, undefined, platform)) {
        if (await isExecutableFile(candidate, platform)) {
            return { executablePath: resolve(candidate), source: 'cli' };
        }
    }
    throw new AgyBinaryError(AGY_BINARY_ERROR.BINARY_MISSING, '未找到官方 agy CLI（未配置 agyCliPath / AGY_CLI_BIN，且未在 PATH 或默认目录找到可执行 agy；可在设置页点击「安装官方 CLI」）。');
}
//# sourceMappingURL=binary.js.map