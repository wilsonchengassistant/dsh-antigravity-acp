import type { SubprocessHandle, SubprocessRuntime } from '@deepseek-ai/dsh-subprocess';
import type { LaunchAcpAgentOptions, OfficialAgentEnvOptions, Stream } from './acp-types.js';
import { AgentLinkError, readPackageVersion } from './acp-types.js';
export { readPackageVersion };
/**
 * ACP 单帧上限（字节）。
 *
 * 对端若吐出一条永远不换行的超长行（畸形输出、二进制垃圾、被劫持的 stdout），
 * 内存会一路涨到宿主被杀。这里设一个远大于任何合法消息的上限（64 MiB），
 * 超限即按协议违规让链路失败——有界 + 可诊断，而不是静默无界增长。
 */
export declare const ACP_MAX_FRAME_BYTES: number;
/** 构造单帧超限的协议违规错误，供流边界与测试复用。 */
export declare function createFrameLimitError(limitBytes: number): AgentLinkError;
/**
 * 按 `\n` 统计当前未完成帧的累计长度，超限时让流报错（调用方据此关闭链路）。
 * `limitBytes` 可注入：生产用 {@link ACP_MAX_FRAME_BYTES}，测试用小上限验证边界。
 */
export declare function boundedFrameStream(source: ReadableStream<Uint8Array>, limitBytes?: number): ReadableStream<Uint8Array>;
/**
 * 直接在 Node stdio 上构建有界 NDJSON `Stream`（兼容 ACP `Stream` 接口）：
 * - 读端按 `\n` 切分并实时约束单帧上限（默认 64 MiB），超限立即以 `AGY_PROTOCOL_VIOLATION` 报错；
 * - 写端直接将 JSON-RPC 消息按行写出并正确传播背压与关闭错误。
 */
export declare function ndjsonStreamFromStdio(stdin: NodeJS.WritableStream, stdout: NodeJS.ReadableStream, limitBytes?: number): Stream;
/** 把由 ctx.subprocess 启动的子进程 stdio 包装成 ACP JSON-RPC 双向流。 */
export declare function agentStreamFromSubprocess(handle: SubprocessHandle): Stream;
/** 委托统一子进程环境构造（供 ACP server 使用）。 */
export declare function officialAgentEnv(options: OfficialAgentEnvOptions): NodeJS.ProcessEnv;
/** 经 ctx.subprocess 启动官方 ACP server（本文件不触碰 child_process）。 */
export declare function launchAcpAgent(subprocess: SubprocessRuntime, options: LaunchAcpAgentOptions): SubprocessHandle;
