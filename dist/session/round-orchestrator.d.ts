import type { GenerateOptions as LlmGenerateOptions, StreamChunk } from '@deepseek-ai/dsh-llm';
import type { McpToolBridge } from '../bridge/mcp-bridge.js';
import type { AgentLink } from '../protocol/agent-link.js';
import type { QuotaAllowance, QuotaProbeOptions } from '../shared/model-groups.js';
import type { CatalogStore } from './catalog-store.js';
import type { SessionCoordinator, TurnDeliveryOutcome } from './session-coordinator.js';
import type { LifecycleAccountRef, LifecycleLog, SessionLifecycleService } from './session-lifecycle.js';
import { type ImageContentOptions } from './transcript.js';
import type { TurnRegistry } from './turn-registry.js';
import type { SessionUsageMemory } from './usage-accounting.js';
type GenerateOptions = LlmGenerateOptions<string>;
export interface RoundOrchestratorDeps {
    readonly cwd: string;
    readonly resolveCwd?: (dshSessionId?: string) => string;
    readonly bridge: McpToolBridge;
    readonly catalog: CatalogStore;
    readonly coordinator: SessionCoordinator;
    readonly registry: TurnRegistry;
    readonly lifecycle: SessionLifecycleService;
    readonly usageMemory: SessionUsageMemory;
    readonly readSettings: () => {
        resumeSessions?: boolean;
        cancelGraceMs?: number;
        idleRecycleMs?: number;
        promptTimeoutMs?: number;
        bridgeParkSettleMs?: number;
        enableNativeImageGeneration?: boolean;
    };
    readonly resolveAccount?: () => LifecycleAccountRef | undefined;
    /**
     * 额度交叉校验：回合以 429 或额度耗尽通告收尾时强制探测一次所选模型是否还有额度。
     * 未提供时保持按文案分类的结果。
     */
    readonly probeQuotaAllowance?: (model: string | undefined, account: LifecycleAccountRef | undefined, signal?: AbortSignal, options?: QuotaProbeOptions) => Promise<QuotaAllowance>;
    readonly isSeededSession?: (dshSessionId: string) => boolean;
    readonly resolveParentSessionId?: (dshSessionId: string) => string | undefined;
    readonly imageOptions: (signal?: AbortSignal) => ImageContentOptions;
    readonly isDisposed: () => boolean;
    readonly isLinkBusy: (link: AgentLink) => boolean;
    readonly cleanupEphemeralSession: (link: AgentLink, sessionId: string, bridgeOwner: string, account: LifecycleAccountRef | undefined) => void;
    readonly recycleLinkQuietly: (link: AgentLink) => Promise<void>;
    readonly log?: LifecycleLog;
}
export declare class RoundOrchestrator {
    #private;
    constructor(deps: RoundOrchestratorDeps);
    streamSerialized(lockKey: string, options: GenerateOptions): AsyncGenerator<StreamChunk>;
}
export declare function classifyTurnOutcome(kind: Extract<StreamChunk, {
    type: 'finish';
}>['reason']['kind'], promptSettled: boolean, context?: {
    reused?: boolean;
    consecutiveErrors?: number;
    retryable?: boolean;
}): TurnDeliveryOutcome;
export {};
