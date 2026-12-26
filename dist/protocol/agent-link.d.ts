import type { AgentLinkHandlers, AgentLinkOptions, AgentLinkRequestOptions, ForkSessionRequest, ForkSessionResponse, InitializeRequest, InitializeResponse, NewSessionRequest, NewSessionResponse, PromptRequest, PromptResponse, ResumeSessionRequest, ResumeSessionResponse, SetSessionConfigOptionRequest, SetSessionConfigOptionResponse, SetSessionModeRequest, SetSessionModeResponse } from './acp-types.js';
export * from './acp-types.js';
export { ACP_MAX_FRAME_BYTES, agentStreamFromSubprocess, boundedFrameStream, createFrameLimitError, launchAcpAgent, officialAgentEnv, } from './agent-stream.js';
/**
 * ACP v1 客户端链接。生命周期：new AgentLink({ stream }) → start() →
 * initialize() → 会话方法 … → close() / `await using`。
 */
export declare class AgentLink implements AsyncDisposable {
    #private;
    constructor(options: AgentLinkOptions);
    /** 链路是否已关闭（主动 close 或对端断流会置位）；已关闭的链路不可复用。 */
    get closed(): boolean;
    /** 补齐或更新入站回调（共享链路复用时确保 adapter 回调挂载生效）。 */
    setHandlers(handlers: AgentLinkHandlers): void;
    /** 是否已完成 initialize。 */
    get initialized(): boolean;
    /** 最近一次 session/new 或 session/fork 保存的会话 id；未创建时为 undefined。 */
    get sessionId(): string | undefined;
    /** 保存的 initialize 响应，供目录/能力观察读取且无需重发 initialize。 */
    get initializeResponse(): InitializeResponse | undefined;
    /** 启动入站消息泵。已关闭或重复调用无副作用。 */
    start(): void;
    /** 发出一次请求并等待关联响应；超时同时发出协作式取消通知。 */
    request<Response = unknown>(method: string, params: unknown, options?: AgentLinkRequestOptions): Promise<Response>;
    /** 发出一条通知（无 id、无响应）。 */
    notify(method: string, params: unknown): Promise<void>;
    /**
     * 握手：initialize。请求携带协议版本与客户端信息；握手专用超时触发
     * AGY_HANDSHAKE_TIMEOUT（区别于普通请求超时码）。
     */
    initialize(params?: Partial<InitializeRequest>): Promise<InitializeResponse>;
    /** 创建会话并保存会话 id。 */
    newSession(request: NewSessionRequest, options?: AgentLinkRequestOptions): Promise<NewSessionResponse>;
    /** 设置会话配置选项（configId/value 形状按 ACP v1 schema）。 */
    setConfigOption(params: SetSessionConfigOptionRequest, options?: AgentLinkRequestOptions): Promise<SetSessionConfigOptionResponse>;
    /**
     * `_meta.antigravity.systemPrompt.append`：agent 是否接受通过 `session/new._meta`
     * 追加客户端 system prompt。
     */
    supportsSystemPromptAppend(): boolean;
    /** `sessionCapabilities.resume`：支持不重放历史的轻量会话恢复。 */
    supportsResumeSession(): boolean;
    /** 轻量恢复已有会话（仅当 agent 声明 `sessionCapabilities.resume` 时可用）。 */
    resumeSession(request: ResumeSessionRequest, options?: AgentLinkRequestOptions): Promise<ResumeSessionResponse>;
    /** `sessionCapabilities.fork`：`agy 1.5.23+` 支持免重放会话分叉。 */
    supportsForkSession(): boolean;
    /** 分叉已有会话（仅当 agent 声明 `sessionCapabilities.fork` 时可用）。 */
    forkSession(request: ForkSessionRequest, options?: AgentLinkRequestOptions): Promise<ForkSessionResponse>;
    /** 设置会话模式（default / accept-edits / auto / plan 由 agent 声明）。 */
    setMode(request: SetSessionModeRequest, options?: AgentLinkRequestOptions): Promise<SetSessionModeResponse>;
    /** 关闭一个会话，释放 agent 侧状态；失败原样抛给调用方决定是否忽略。 */
    closeSession(sessionId?: string, options?: AgentLinkRequestOptions): Promise<void>;
    /** 发送一轮用户 prompt；响应只含 stopReason，流式内容走 session/update。 */
    prompt(params: PromptRequest, options?: AgentLinkRequestOptions): Promise<PromptResponse>;
    /** 取消会话当前回合（通知，无响应）。 */
    cancel(sessionId?: string): Promise<void>;
    /** 关闭链接：拒绝所有在途请求、关闭出站流、等待入站泵结束。幂等。 */
    close(): Promise<void>;
    /** 支持 `await using link = new AgentLink(...)` 自动释放链路。 */
    [Symbol.asyncDispose](): Promise<void>;
}
