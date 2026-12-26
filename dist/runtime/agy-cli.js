/**
 * 官方 `agy` CLI 的只读取数与维护通道兼容汇总出口（thin barrel）。
 *
 * 具体实现已按职责拆分至：
 * - `./cli-runner.ts`：子进程执行器与结构化 `AgyCliError`
 * - `./account-refusal.ts`：Google 账号拒绝分类与验证链接白名单
 * - `./agy-usage.ts`：`usage --json` 与 `models` 查询解析
 * - `./agy-conversations.ts`：`conversations` 存储统计、分块清理与维护
 * - `./binary.ts`：`agyCliCandidates` 二进制候选路径解析
 * - `../shared/model-families.ts`：`parseAgyModels` / `foldCliModelFamilies`
 */
export { foldCliModelFamilies, parseAgyModels, } from '../shared/model-families.js';
export { classifyAgyAccountRefusal, extractVerificationUrl, refusalToQuotaError, } from './account-refusal.js';
export { CLEAN_CONVERSATION_IDS_CHUNK_SIZE, cleanAgyConversationIds, createEphemeralConversationCleaner, fetchAgyConversationsSummary, maintainAgyConversations, parseAgyConversationsList, } from './agy-conversations.js';
export { fetchAgyModels, fetchAgyUsage, parseAgyUsage, QUOTA_CACHE_MS, } from './agy-usage.js';
export { agyCliCandidates } from './binary.js';
export { AGY_CLI_TIMEOUT_MS, AgyCliError, CLI_AUTH_FAILURE_RE, createSubprocessCliRun, } from './cli-runner.js';
//# sourceMappingURL=agy-cli.js.map