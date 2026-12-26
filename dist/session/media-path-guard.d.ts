import type { RequestPermissionRequest } from '@agentclientprotocol/sdk';
import { OFFLOADED_MEDIA_TAIL_RE } from '../shared/media-patterns.js';
export { OFFLOADED_MEDIA_TAIL_RE };
export declare const NATIVE_MEDIA_READ_TOOLS: Set<string>;
export declare const MEDIA_PATH_FIELDS: readonly ["Path", "path", "file_path", "filePath", "AbsolutePath", "absolute_path"];
export declare function stripFileScheme(raw: string): string | undefined;
export declare function hasUnsafePathSyntax(rawPath: string): boolean;
/**
 * 四重锁死极窄白名单（Issue #13 / Issue #25）：
 * - 当本回合已向 `agy` 回传过工具图片（`hasDeliveredImage`）时，允许 `agy` 原生只读
 *   `read_file` / `view_file` 读取当前账号当前会话刚落盘的
 *   `.../brain/<sessionId>/.system_generated/steps/<N>/media_<I>.<ext>` 图片文件；
 * - 当本回合已批准过原生生图（`hasGeneratedImage`）时，额外允许只读查看当前会话
 *   `.../brain/<sessionId>/<safeName>.<ext>` 刚生成的图片文件。
 */
export declare function matchOffloadedMediaRead(request: RequestPermissionRequest, context: {
    sessionId: string;
    hasDeliveredImage: boolean;
    hasGeneratedImage?: boolean;
    allowedBrainRoots?: readonly string[];
}): string | undefined;
export interface NativeImageGenerationMatch {
    readonly imageName: string;
    readonly referenceCount: number;
}
/**
 * 原生 Nano Banana 生图（`generate_image`）权限守卫（Issue #25）：
 * 仅在显式开启 `enableNativeImageGeneration` 时放行，且全链路 fail-closed 校验：
 * 1. `Prompt` 为非空字符串，`ImageName` 满足安全文件名约束（禁止路径分隔符与穿越）；
 * 2. 若提供 `AspectRatio`，必须在官方支持的 7 种比例白名单内；
 * 3. 若提供 `ImagePaths`（最多 3 张参考图），每条路径均须经 `realpath` 解析防符号链接逃逸，
 *    且严格落在当前 DSH 工作区 `cwd` 或当前账号当前会话 `brain/<sessionId>/` 内、限图片扩展名。
 */
export declare function matchNativeImageGeneration(request: RequestPermissionRequest, context: {
    sessionId: string;
    enabled: boolean;
    cwd?: string;
    allowedBrainRoots?: readonly string[];
}): NativeImageGenerationMatch | undefined;
