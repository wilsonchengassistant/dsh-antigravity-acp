/**
 * 官方 `agy` 目录结构常量与路径计算（零向上依赖，打破 `accounts ↔ runtime` 循环依赖）。
 */
import { join } from 'node:path';
export const APP_DATA_DIR_NAME = 'antigravity-cli';
export const CLI_TOKEN_FILENAME = 'antigravity-oauth-token';
export const CLI_TOKEN_SUBPATH = ['.gemini', APP_DATA_DIR_NAME, CLI_TOKEN_FILENAME];
export function geminiDirOf(accountDir) {
    return join(accountDir, '.gemini');
}
export function appDataDirOf(accountDir) {
    return join(accountDir, '.gemini', APP_DATA_DIR_NAME);
}
//# sourceMappingURL=agy-paths.js.map