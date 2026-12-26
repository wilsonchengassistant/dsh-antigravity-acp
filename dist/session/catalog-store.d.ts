import type { SessionConfigOption } from '@agentclientprotocol/sdk';
import type { LlmModelInfo, LlmResolvedModelInfo } from '@deepseek-ai/dsh-llm';
import { type CliModelEntry } from '../shared/model-families.js';
export interface CatalogModelEntry {
    id: string;
    name: string;
    description?: string;
    contextWindow?: number;
}
export interface CachedThoughtLevel {
    configId: string;
    options: Array<{
        value: string;
        name: string;
        description?: string;
    }>;
    currentValue?: string;
}
export interface SessionAvailableModel {
    readonly modelId: string;
    readonly name?: string;
    readonly description?: string;
}
export interface SessionModelsContainer {
    readonly models?: {
        readonly availableModels?: readonly SessionAvailableModel[] | null;
    } | null;
    readonly availableModels?: readonly SessionAvailableModel[] | null;
}
export interface CatalogStoreOptions {
    cacheDir?: string;
    readHiddenModels?: () => readonly string[] | undefined;
    canReadImages?: () => boolean;
    loadCliModels?: (force?: boolean, signal?: AbortSignal) => Promise<readonly CliModelEntry[]>;
    onCatalogChanged?: () => void;
    log?: {
        info?(message: string): void;
        warn(message: string, error?: unknown): void;
    };
}
/**
 * `agy 1.5.32+` 启用 `AGY_CLI_AUTO_COMPACT_OVERRIDE=100%` 后，ACP 执行器经
 * `ClampCheckpointConfigForModelInfo` 按 `contextWindow - maxOutputTokens` 裁剪得到的真实上限
 * （见 docs/claims.md #46、#68）：
 * - Gemini 4 系列及默认 Orchestrator（1,048,576 - 262,144）：`786,432`；
 * - Claude 5.5 系列（1,000,000 - 128,000）：`872,000`；
 * - Orchestrator Argon（1,048,576 - 65,536）：`983,040`。
 *
 * 对外上报给 DSH 的上下文窗口统一按模型族真实上限封顶，确保 DSH 水位显示精确且自身自动压缩与
 * `session/fork` 抢先于上游静默 Checkpoint 触发；`catalog.json` 仍保留上游原始观测值。
 */
export declare const AGY_ACP_EFFECTIVE_MAX_CONTEXT_WINDOW = 786432;
export declare const AGY_ACP_CLAUDE_MAX_CONTEXT_WINDOW = 872000;
export declare const AGY_ACP_ARGON_MAX_CONTEXT_WINDOW = 983040;
/** 返回 `agy 1.5.32+`（`AGY_CLI_AUTO_COMPACT_OVERRIDE=100%`）下指定模型族的实际有效上下文窗口上限。 */
export declare function effectiveMaxContextWindowFor(modelId: string): number;
/**
 * 尚未拿到真实会话 `usage_update.size` 前的家族默认上下文窗口，避免已有会话首次切入
 * Antigravity 模型时被 DSH `compaction-basic` 的 `no context capacity` 检查直接阻断。
 * 仅作内存兜底，绝不写入 `catalog.json`；一旦收到上游实测值即被精确覆盖（且仍受模型族上限约束）。
 */
export declare function defaultContextWindowFor(modelId: string): number;
export declare class CatalogStore {
    #private;
    constructor(options?: CatalogStoreOptions);
    get imageSupported(): boolean | undefined;
    get shrinkDetected(): boolean;
    setImageSupported(supported: boolean): void;
    clearCliModels(): void;
    noteContextWindow(modelId: string, size: number): void;
    /**
     * 吸收一次 agent `session/new` / `set_config_option` / `config_option_update` 返回的 configOptions。
     *
     * - `currentValue`（思考档位）会成为模型元数据的 `defaultEffort`，**只有聊天会话有权写它**
     *   （标题 / 压缩 / 探针等 `authoritative: false` 观测只学选项表、保留已有 `currentValue`）。
     * - 同时按 `modelSelector.currentValue` 分模型记录 `state.thoughtLevel`，彻底避免
     *   Hydrogen/Neon 的 `xhigh` 串台到 Carbon/Claude 或被低档位模型覆盖。
     */
    observeConfigOptions(configOptions: readonly SessionConfigOption[] | null | undefined, options?: {
        readonly authoritative?: boolean;
        readonly modelId?: string;
        readonly allowShrink?: boolean;
    }): boolean;
    /**
     * 吸收 ACP `session/new` 或 `session/resume` 响应里附带的 `models.availableModels`
     *（含带 `-low/-medium/-high/-xhigh` 后缀的完整模型组合），直接折叠得到各家族精确的
     * `thought_level` 档位清单，无需额外部署或调用 `agy models` CLI 子进程。
     */
    observeAvailableModels(source: SessionModelsContainer | unknown, options?: {
        readonly allowShrink?: boolean;
    }): boolean;
    /** 等待所有排队的目录缓存落盘完成。 */
    flush(): Promise<void>;
    /**
     * 刷新 CLI 只读清单（用于补齐 ACP 尚未观测到的模型以及每个家族的实际思考档位）。
     *
     * 单飞 + 世代守卫：`clearCliModels()` 递增 `#cliEpoch` 并分离在途句柄，防止旧刷新脏写。
     */
    refreshCliModels(force?: boolean, signal?: AbortSignal): Promise<void>;
    /** 给 DSH 模型选择器的列表（已过滤 `hiddenModels`）。 */
    listVisibleModels(provider?: string): Promise<LlmModelInfo[]>;
    /** 给设置页展示的完整模型列表（不含隐藏过滤，以便重新启用）。 */
    listAllModels(provider?: string): Promise<LlmModelInfo[]>;
    resolveModel(provider: string, modelId: string, signal?: AbortSignal): Promise<LlmResolvedModelInfo>;
}
