/**
 * 并发回合与链路引用注册表（供 `AntigravityAcpAdapter` 委派使用）。
 *
 * 收拢原先散落在 `adapter.ts` 里的五张并发状态表：
 * - `turnsBySession`：按 ACP `sessionId` 路由入站 `session/update` 与 `session/request_permission`；
 * - `turnsByKey`：按 DSH 对话 `lockKey` 查找活跃工具续轮；
 * - `locks`：按对话串行排队（支持带 `AbortSignal` 取消排队），不同对话完全并发；
 * - `pendingCancels`：取消后等待 agent 确认停止的宽限追踪与超时强回收；
 * - `streamsByLink`：按 `AgentLink` 精确计数活跃流，判断链路是否空闲或存在并发兄弟回合。
 */
import type { AgentLink } from '../protocol/agent-link.js';
import type { ContinuationState } from './session-reuse.js';
import type { PromptTurn } from './turn-runner.js';
export interface ActiveConversation {
    turn: PromptTurn;
    link: AgentLink;
    continuation: ContinuationState;
    routeModel: string;
    /** 当前消费步尚未通过 advance 落盘；防止 settle 用上一步快照清除 inFlight。 */
    checkpointDirty: boolean;
    unsubBridge: () => void;
}
export interface PendingCancel {
    readonly turn: PromptTurn;
    readonly link: AgentLink;
    readonly sessionId: string;
    readonly promise: Promise<void>;
    readonly timer: ReturnType<typeof setTimeout> | undefined;
    readonly resolve?: () => void;
}
export interface TurnRegistryOptions {
    onLinkIdle?: (link: AgentLink) => void;
}
export declare class TurnRegistry {
    #private;
    constructor(options?: TurnRegistryOptions);
    get hasActiveOrCancelling(): boolean;
    getBySession(sessionId: string): ActiveConversation | undefined;
    getByKey(lockKey: string): ActiveConversation | undefined;
    activeValues(): IterableIterator<ActiveConversation>;
    registerActive(lockKey: string, active: ActiveConversation): void;
    cleanupActive(lockKey: string, active: ActiveConversation): void;
    isLinkBusy(link: AgentLink): boolean;
    hasOtherActiveTurnsOnLink(link: AgentLink, excludeSessionId: string): boolean;
    retainLinkStream(link: AgentLink): void;
    releaseLinkStream(link: AgentLink): void;
    notifyIdleIfUnused(link: AgentLink): void;
    acquireConversationLock(key: string, signal?: AbortSignal): Promise<() => void>;
    getPendingCancel(sessionId: string): PendingCancel | undefined;
    trackPendingCancel(input: {
        sessionId: string;
        link: AgentLink;
        turn: PromptTurn;
        graceMs: number;
        forceReclaim: () => Promise<void>;
    }): void;
    resolvePendingCancel(turn: PromptTurn): void;
    dispose(): void;
}
