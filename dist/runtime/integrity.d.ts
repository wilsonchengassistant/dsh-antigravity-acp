/**
 * Windows 强制完整性级别（MIC）只读诊断与 `icacls` 子进程辅助。
 *
 * ## 为什么需要它
 *
 * DSH 把 `$DSH_HOME`（默认 `~/.dsh`）整棵树显式标成 **Low 强制完整性**
 * （`icacls` 可见 `Mandatory Label\Low Mandatory Level:(OI)(CI)(NW)`）。Windows 在
 * 创建进程时**会采用映像文件的强制完整性标签**，所以任何从该树下启动的可执行文件
 * 都以 LOW 运行。
 *
 * LOW 进程受 MIC「禁止向上写」约束，无法向中等完整性的用户目录（如 `~/.gemini/antigravity-cli/`）
 * 写入刷新后的 OAuth 凭据、会话 SQLite 或临时文件，导致官方 Go `agy` CLI 在认证刷新、
 * 会话存储初始化或 `session/new` 阶段拒绝访问或失败。
 *
 * 因此官方 `agy` 二进制必须安装在 Low 标签树（`~/.dsh`）之外的标准目录（如
 * `%LOCALAPPDATA%\agy\bin`），本模块负责在启动前把「仍然落在 Low 树里」这种情况**显式
 * 报出来**，而不是让用户面对隐蔽的写入失败。
 *
 * ## 边界
 *
 * 纯只读：只跑一次 `icacls <目标>` 读标签，不修改任何 ACL/标签。探测失败（平台
 * 不是 Windows、icacls 不可用、输出无法解析）一律 **fail-open**：当作正常，绝不
 * 因为探测本身失败而阻断启动。
 */
import type { SubprocessRuntime } from '@deepseek-ai/dsh-subprocess';
/** icacls 输出里低完整性标签的英文标记（该字段不随系统语言本地化，实测有效）。 */
export declare const LOW_INTEGRITY_MARKER = "Mandatory Label\\Low Mandatory Level";
/** 默认 `icacls` 只读探测超时（毫秒）。 */
export declare const DEFAULT_ICACLS_TIMEOUT_MS = 5000;
/**
 * 解析 `icacls <file>` 输出，判断目标文件是否带 Low 强制完整性标签。
 *
 * 只认英文 `Mandatory Label\Low Mandatory Level`：icacls 的其余文案会本地化
 * （中文系统上会打印「已成功处理 1 个文件」），但这个标签名不会。宁可漏报也不
 * 误报——误报会把本来可用的配置判成不可用。
 */
export declare function parseLowIntegrityLabel(icaclsOutput: string): boolean;
/** 面向用户的诊断文案；不含任何凭据。 */
export declare function describeLowIntegrity(executablePath: string): string;
export type IntegrityRunner = (target: string) => Promise<string | undefined>;
/**
 * 通过宿主 `subprocess` 只读执行 `icacls`；非零退出码或异常时 fail-open 返回 `undefined`。
 */
export declare function runIcacls(subprocess: SubprocessRuntime, dir: string, args: readonly string[], timeoutMs?: number): Promise<string | undefined>;
/**
 * 只读探测目标文件是否带 Low 标签。非 Windows 直接返回 false（不探测）。
 * `run` 返回 undefined 表示探测本身不可用 → fail-open。
 */
export declare function isLowIntegrityTarget(target: string, run: IntegrityRunner, platform?: NodeJS.Platform): Promise<boolean>;
