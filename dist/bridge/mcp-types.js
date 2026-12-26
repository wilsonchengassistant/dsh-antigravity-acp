/**
 * 私有 loopback MCP 桥公共常量、类型契约与鉴权辅助。
 */
import { AGY_BRIDGE_ERROR } from '../core/errors.js';
import { timingSafeTokenEqual } from '../core/guards.js';
export { AGY_BRIDGE_ERROR };
export const BRIDGE_MCP_SERVER_NAME = 'dsh-tools';
export const BRIDGE_AUTH_HEADER = 'authorization';
export const BRIDGE_SESSION_HEADER = 'mcp-session-id';
export function matchesBridgeToken(header, token) {
    return timingSafeTokenEqual(`Bearer ${token}`, header);
}
//# sourceMappingURL=mcp-types.js.map