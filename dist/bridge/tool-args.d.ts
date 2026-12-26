/**
 * 工具参数签名渲染、参数预检与缺失提示生成（纯函数，无 IO）。
 *
 * 暴露预算规划与溢出路由合成已拆分至 `./tool-router-plan.ts`，此处统一重导出以保持调用方兼容。
 */
import type { ToolSchema } from '@deepseek-ai/dsh-llm';
export { agyTokens, BRIDGE_ROUTER_TOOL_NAME, buildRouterToolSchema, cutUtf8Text, type ExposedToolsPlan, MCP_BRIDGE_MAX_PREFIX_LEN, MCP_TOOL_ALWAYS_LOAD_META, MCP_TOOL_MAX_FULL_NAME_LEN, MCP_TOOL_MAX_SHORT_NAME_LEN, MCP_TOOL_OVERHEAD_BYTES, MCP_TOOLS_HARD_BUDGET_BYTES, MCP_TOOLS_MIN_BUDGET_BYTES, MCP_TOOLS_SAFE_BUDGET_BYTES, MIN_TEXT_BYTES, planExposedTools, requiresRouterForNameSafety, type ToolBudgetOptions, } from './tool-router-plan.js';
export interface ToolArgumentIssues {
    missing: string[];
    unknown: string[];
}
export declare function renderToolSignature(tool: ToolSchema): string;
export declare function renderToolSignatures(tools: readonly ToolSchema[], options?: {
    maxBytes?: number;
    hardBudgetBytes?: number;
    perToolOverheadBytes?: number;
}): string | undefined;
export declare function inspectToolArguments(tool: Pick<ToolSchema, 'parameters'>, args: unknown): ToolArgumentIssues;
export declare function safeKeyNames(keys: readonly string[], limit?: number): string[];
/** 渲染单个 DSH 工具未压缩的完整说明与参数 schema，供桥侧本地查表即时返回。 */
export declare function formatFullToolSchema(tool: ToolSchema): string;
/** 为缺参报错提取缺失字段的原始约束与说明，避免模型反复盲猜。 */
export declare function formatMissingParameterHints(tool: ToolSchema, missing: readonly string[]): string;
