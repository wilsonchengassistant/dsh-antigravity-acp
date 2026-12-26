/**
 * 官方 Antigravity CLI（`agy`）的一键安装。
 *
 * 为什么由插件自己实现，而不是执行官方脚本
 * `curl -fsSL https://antigravity.google/cli/install.sh | bash`（Unix）或
 * `irm https://antigravity.google/cli/install.ps1 | iex`（Windows）：
 *
 * 1. **不执行远端脚本**。把网络返回直接交给 shell / PowerShell，等于让远端决定本机
 *    执行什么；插件里出现这种调用之后，任何上游跳转或镜像劫持都能直接变成代码执行。
 *    这里只复现官方脚本的**行为**：查 manifest、下载、校验、落盘。
 * 2. **校验是硬性的**。官方 manifest 带 `sha512`，脚本也是先校验再安装；这里
 *    保持同样顺序，且校验失败一律不落盘（临时文件在 `finally` 中回收）。
 * 3. **流式低内存管线**。`response.body` 边下载边计算 SHA-512，同时按包格式走
 *    `createGunzip()` + 流式 tar 解包（Unix `.tar.gz`）或直写裸可执行文件（Windows `.exe`），
 *    320+ MiB 官方包的峰值内存保持在 10 MB 以内。
 * 4. **只装到用户目录**。Unix 安装目标是 `~/.local/bin/agy`，Windows 安装目标是
 *    `%LOCALAPPDATA%\agy\bin\agy.exe`（与官方脚本默认一致），不需要管理员权限，
 *    也不碰 DSH home（后者在 Windows 上带 Low 强制完整性标签）。
 *
 * 与官方脚本的差异（刻意为之）：
 * - 不跑 `agy install` 那一步（它改 shell rc / 用户 PATH），插件通过默认候选路径自动发现二进制；
 * - `.tar.gz` 解包只取单个可执行文件，不展开整个归档；
 * - 下载限制在 {@link AGY_CLI_DOWNLOAD_HOSTS} 白名单内，且拒绝重定向。
 */
import type { CliInstallProgress } from '../shared/rpc-contract.js';
/** 官方 release manifest 的服务端点（与官方 install.sh 的 DOWNLOAD_BASE_URL 一致）。 */
export declare const AGY_CLI_MANIFEST_BASE = "https://antigravity-cli-auto-updater-974169037036.us-central1.run.app";
/**
 * 允许下载的域名。
 *
 * manifest 服务给出真实下载地址，落在 Google 的公共存储桶上；两处都必须显式列出，
 * 否则一次被篡改的 manifest 就能把下载引到任意主机。
 */
export declare const AGY_CLI_DOWNLOAD_HOSTS: ReadonlySet<string>;
/** 默认 manifest 请求超时与大包流式下载无进展空闲超时（毫秒）。 */
export declare const AGY_CLI_INSTALL_TIMEOUT_MS = 60000;
/** 默认大包流式下载总超时上限（15 分钟，适配 320+ MiB 官方安装包在代理/慢网环境下持续传输）。 */
export declare const AGY_CLI_DOWNLOAD_TIMEOUT_MS: number;
export declare const AGY_CLI_INSTALL_ERROR: {
    readonly UNSUPPORTED_PLATFORM: "AGY_CLI_UNSUPPORTED_PLATFORM";
    readonly MANIFEST_UNAVAILABLE: "AGY_CLI_MANIFEST_UNAVAILABLE";
    readonly MANIFEST_INVALID: "AGY_CLI_MANIFEST_INVALID";
    readonly DOWNLOAD_REJECTED: "AGY_CLI_DOWNLOAD_REJECTED";
    readonly DOWNLOAD_FAILED: "AGY_CLI_DOWNLOAD_FAILED";
    readonly CHECKSUM_MISMATCH: "AGY_CLI_CHECKSUM_MISMATCH";
    readonly EXTRACT_FAILED: "AGY_CLI_EXTRACT_FAILED";
    readonly INSTALL_FAILED: "AGY_CLI_INSTALL_FAILED";
};
export declare class AgyCliInstallError extends Error {
    readonly code: string;
    constructor(code: string, message: string, options?: {
        cause?: unknown;
    });
}
export interface AgyCliManifest {
    version: string;
    url: string;
    sha512: string;
}
export interface AgyCliTarget {
    /** manifest 里的 platform 段名，例如 `linux_amd64`、`darwin_arm64`、`linux_amd64_musl`、`windows_amd64`。 */
    platform: string;
    /** 安装后的文件名（Unix 为 `agy`，Windows 为 `agy.exe`）。 */
    executable: string;
}
/**
 * 按 OS / 架构 / libc 决定要下载哪个平台包。
 *
 * 规则逐条对齐官方 `install.sh` 与 `install.ps1`：
 * - Windows：`windows_amd64` / `windows_arm64`（`agy.exe`）；
 * - macOS：`darwin_amd64` / `darwin_arm64`；
 * - Linux / Android：Termux（`android` 或 `isAndroid`）用 Bionic 包，musl 系统用 `_musl` 变体，其余用 glibc 包。
 */
export declare function resolveAgyCliTarget(input?: {
    platform?: NodeJS.Platform;
    arch?: string;
    isMusl?: boolean;
    isAndroid?: boolean;
}): AgyCliTarget;
/**
 * 解析官方 CLI 的平台默认安装目录，与官方 `install.sh` / `install.ps1` 及 `agyCliCandidates` 保持一致：
 * - Windows：`%LOCALAPPDATA%\agy\bin`（缺省回退 `<home>\AppData\Local\agy\bin`），避开带 Low 完整性标签的 `$DSH_HOME`；
 * - macOS / Linux / Android：`<home>/.local/bin`。
 */
export declare function resolveDefaultAgyCliInstallDir(env?: Readonly<Record<string, string | undefined>>, home?: string, platform?: NodeJS.Platform): string;
/** 只接受 https 且主机在白名单内的地址。 */
export declare function assertAgyCliUrl(raw: string): URL;
/** 解析 manifest；字段缺失或类型不对一律拒绝，不猜默认值。 */
export declare function parseAgyCliManifest(payload: unknown): AgyCliManifest;
/** 安装结果；`installed: false` 表示已存在、本次未改动。 */
export interface AgyCliInstallResult {
    installed: boolean;
    path: string;
    version: string;
}
export interface AgyCliInstallOptions {
    /** 安装目录；与官方脚本一致（Unix 为 `$HOME/.local/bin`，Windows 为 `%LOCALAPPDATA%\agy\bin`）。 */
    targetDir: string;
    /** manifest 抓取；注入便于测试与代理复用。 */
    fetchImpl: typeof fetch;
    /** 平台事实覆盖（测试用）。 */
    target?: AgyCliTarget;
    /** 可选：为 true 时即使目标二进制已存在也强制下载并原子覆盖升级。 */
    force?: boolean;
    signal?: AbortSignal;
    /** manifest 请求超时与大包下载空闲超时（默认 {@link AGY_CLI_INSTALL_TIMEOUT_MS} = 60_000 ms）。 */
    timeoutMs?: number;
    /** 大包下载总超时上限（默认 {@link AGY_CLI_DOWNLOAD_TIMEOUT_MS} = 900_000 ms）。 */
    downloadTimeoutMs?: number;
    /** 进度回调：`stage` 是给用户看的短句。 */
    onStage?: (stage: string) => void;
    /** 结构化进度回调（供设置页进度条展示阶段、已下载/总字节、百分比与实时速率）。 */
    onProgress?: (progress: CliInstallProgress, stage: string) => void;
    /** 已存在的二进制探测（默认读文件可执行性）。 */
    exists?: (path: string) => Promise<boolean>;
    /** `.tar.gz` 解压输出字节上限（默认 {@link MAX_BINARY_UNCOMPRESSED_BYTES}，测试可覆写）。 */
    maxUncompressedBytes?: number;
}
/**
 * 从内存中的 tar 字节里取出目标可执行文件（支持 USTAR、PAX `x` 与 GNU LongName `L`，严格边界校验）。
 */
export declare function extractExecutableFromTar(archive: Uint8Array, candidates: readonly string[]): Buffer;
/**
 * `.tar.gz` 解压后的最大输出字节数。
 *
 * 官方 `agy` 二进制现约 320+ MiB，下限不低于 512 MiB 且对齐下载上限（1 GiB），
 * 既避免误杀真实官方二进制，又阻断数 GB 以上的 gzip 解压炸弹。
 */
export declare const MAX_BINARY_UNCOMPRESSED_BYTES: number;
/** 解压 `.tar.gz` 归档并强制限制解压输出上限，阻断 gzip 炸弹。 */
export declare function gunzipArchive(compressed: Uint8Array, maxOutputLength?: number): Promise<Buffer>;
/**
 * 安装官方 CLI 到 `targetDir`，返回最终路径。
 *
 * 流程与官方脚本一致：manifest → 流式下载（同步计算 SHA-512 + 解压/解包直写临时文件）→
 * 校验 SHA-512 → `chmod 0o755` → 原子 `rename` 替换目标文件。
 * 校验失败或任何中途异常都会关闭并清理临时文件，绝不污染目标路径。
 */
export declare function installAgyCli(options: AgyCliInstallOptions): Promise<AgyCliInstallResult>;
