/**
 * ACP v1 协议层公共类型、错误模型与客户端元数据定义。
 *
 * 集中收敛 `@agentclientprotocol/sdk` 的类型导出、本包 `AGY_*` 协议错误码、
 * 入站回调契约、请求超时控制器、启动参数形状与缓存包版本读取，
 * 避免 `protocol` 子模块对 `bridge` 产生反向依赖。
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isRecord } from '../core/guards.js';
/** ACP v1 协议版本号（对齐 `@agentclientprotocol/sdk` 与 `agy 1.6.1` `acp-initialize.json`）。 */
export const PROTOCOL_VERSION = 1;
import { AGY_LINK_ERROR } from '../core/errors.js';
export { AGY_LINK_ERROR };
/** ACP / JSON-RPC 标准资源不存在错误码（`agy 1.5.20+` 对失效或跨应用会话返回 `-32002`）。 */
export const ACP_JSONRPC_RESOURCE_NOT_FOUND = -32002;
export class AgentLinkError extends Error {
    /** AGY_* 机器错误码。 */
    code;
    /** 对端返回的 JSON-RPC 错误细节（AGY_AGENT_REFUSED 时存在）。 */
    jsonRpc;
    constructor(code, message, options) {
        super(message, options);
        this.name = 'AgentLinkError';
        this.code = code;
        this.jsonRpc = options?.jsonRpc;
    }
}
export function isResourceNotFoundError(error) {
    return (error instanceof AgentLinkError &&
        error.code === AGY_LINK_ERROR.AGENT_REFUSED &&
        error.jsonRpc?.code === ACP_JSONRPC_RESOURCE_NOT_FOUND);
}
let cachedPackageVersion;
/** 读本包 package.json 的版本（src 与 dist 到它的相对路径一致，结果缓存）；读不到不影响启动。 */
export function readPackageVersion() {
    if (cachedPackageVersion !== undefined)
        return cachedPackageVersion;
    try {
        const file = fileURLToPath(new URL('../../package.json', import.meta.url));
        const parsed = JSON.parse(readFileSync(file, 'utf8'));
        const version = isRecord(parsed) ? parsed.version : undefined;
        cachedPackageVersion = typeof version === 'string' && version.length > 0 ? version : '0.0.0';
    }
    catch {
        cachedPackageVersion = '0.0.0';
    }
    return cachedPackageVersion;
}
/** 官方 client 实现信息（initialize 上报）。 */
export const AGY_CLIENT_INFO = {
    name: 'dsh-bundle-antigravity-acp',
    version: readPackageVersion(),
};
/** 向官方 agent 声明的 client 能力：一律关闭，工具全走私有 MCP 桥回到 DSH。 */
export const AGY_CLIENT_CAPABILITIES = {
    fs: { readTextFile: false, writeTextFile: false },
    terminal: false,
};
/**
 * 畸形帧的诊断预览：只用于定位，不进入模型上下文。
 *
 * 截断长度并压成单行，避免把一条超大/多行的坏消息整段写进日志。
 * 环形引用等序列化异常也在这里兜住。
 */
export function safeMessagePreview(message) {
    try {
        return JSON.stringify(message).slice(0, 200);
    }
    catch {
        return '<无法序列化的消息>';
    }
}
//# sourceMappingURL=acp-types.js.map