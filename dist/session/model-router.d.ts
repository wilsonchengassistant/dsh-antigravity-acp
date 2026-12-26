/**
 * ACP 1.5+ 纯模型 / 思考档位 / 模式选择器路由。
 *
 * v1.0 破坏性清理：
 * - 只认显式 `category === 'model'` 与 `category === 'thought_level'`；
 * - 不再保留 `server-default` 占位 ID 与旧 agent 的档位后缀路由兼容路径；
 * - 思考档位不在 agent 声明选项内时直接抛 `AGY_EFFORT_UNSUPPORTED`（绝不静默收敛）。
 */
import type { SessionConfigOption, SessionConfigSelect, SessionConfigSelectOption } from '@agentclientprotocol/sdk';
import { AGY_ROUTING_ERROR } from '../core/errors.js';
import type { AgentLink } from '../protocol/agent-link.js';
export { AGY_ROUTING_ERROR };
export interface ModelSelector {
    configId: string;
    options: readonly SessionConfigSelectOption[];
    currentValue?: string;
}
export interface ThoughtLevelSelector {
    configId: string;
    options: readonly SessionConfigSelectOption[];
    currentValue?: string;
}
export declare function flattenSelectOptions(options: SessionConfigSelect['options']): readonly SessionConfigSelectOption[];
export declare function findModelSelector(configOptions: readonly SessionConfigOption[] | null | undefined): ModelSelector | undefined;
export declare function findThoughtLevelSelector(configOptions: readonly SessionConfigOption[] | null | undefined): ThoughtLevelSelector | undefined;
export declare function normalizeEffort(effort?: {
    toString(): string;
}): string | undefined;
/**
 * 判断当前会话的 ACP `configOptions` 是否与目标模型 / 思考档位不一致，需要调用 `session/set_config_option` 原位同步。
 */
export declare function selectionNeedsUpdate(configOptions: readonly SessionConfigOption[] | null | undefined, model: string, effort?: {
    toString(): string;
}): boolean;
/**
 * 为新建、恢复或复用的 ACP 会话设置模型与思考强度（ACP 1.5+ 双通道）。
 * 返回更新后的 configOptions（供 LiveSession / CatalogStore 同步）。
 */
export declare function applySessionSelection(input: {
    link: AgentLink;
    sessionId: string;
    configOptions: readonly SessionConfigOption[] | null | undefined;
    model: string;
    effort?: {
        toString(): string;
    };
    /** 为 true 时即使本地缓存的 `currentValue` 一致，也强制重发 `session/set_config_option` 以纠正上游静默漂移。 */
    force?: boolean;
    signal?: AbortSignal;
    log?: {
        info(msg: string): void;
        warn(msg: string, err?: unknown): void;
    };
    /** 每次 `session/set_config_option` 返回新 `configOptions` 时立即回调，防止模型切换成功但档位校验失败时状态漂移。 */
    onConfigOptions?: (options: readonly SessionConfigOption[]) => void;
}): Promise<readonly SessionConfigOption[] | undefined>;
/**
 * 强制将 ACP 会话锁定在 `default` 模式：
 * 权限管理全权归 DSH，`agy` 不得工作在 `auto` / `accept-edits` 等会跳过 `session/request_permission`
 * 直接放行原生工具的模式。仅当 agent 当前模式偏离 `default` 且声明支持 `default` 时发起 `session/set_mode`。
 */
export declare function enforceDefaultAgentMode(input: {
    link: AgentLink;
    sessionId: string;
    modes: {
        currentModeId?: string;
        availableModes?: readonly {
            id: string;
        }[];
    } | null | undefined;
    signal?: AbortSignal;
    log?: {
        info(msg: string): void;
        warn(msg: string, err?: unknown): void;
    };
}): Promise<void>;
