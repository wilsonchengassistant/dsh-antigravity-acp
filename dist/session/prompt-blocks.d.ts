/**
 * 消息编码、图像附件解析、MCP 工具结果与步间宿主通知内容块构建。
 */
import type { ContentBlock } from '@agentclientprotocol/sdk';
import type { ImageAttachmentRef, StoredImageAttachment } from '@deepseek-ai/dsh-attachment';
import type { ContentBlock as DshContentBlock, ImageBlock, RequestMessage } from '@deepseek-ai/dsh-llm';
import type { McpCallToolResult } from '../bridge/mcp-types.js';
import { utf8Bytes } from '../core/guards.js';
export { utf8Bytes };
export declare const MID_TURN_EVENTS_OPEN = "<dsh-mid-turn-events>";
export declare const MID_TURN_EVENTS_CLOSE = "</dsh-mid-turn-events>";
export declare const MID_TURN_EVENTS_NOTICE_TEXT = "\u4EE5\u4E0B\u662F\u672C\u6B65\u5DE5\u5177\u6267\u884C\u671F\u95F4 DSH \u6295\u9012\u7684\u5BBF\u4E3B\u4E8B\u4EF6\u4E0E\u4E0A\u4E0B\u6587\u901A\u77E5\uFF08\u4F8B\u5982\u5B50\u667A\u80FD\u4F53\u5B8C\u6210\u6C47\u62A5\u3001\u540E\u53F0\u4EFB\u52A1\u7ED3\u679C\u3001\u6280\u80FD\u5185\u5BB9\u6216\u73AF\u5883\u66F4\u65B0\uFF09\uFF0C\u5B83\u4EEC\u5E76\u975E\u4E0A\u8FF0\u5DE5\u5177\u81EA\u8EAB\u7684\u8FD4\u56DE\u5185\u5BB9\uFF0C\u8BF7\u4E00\u5E76\u9605\u8BFB\u5E76\u5904\u7406\uFF1A";
export declare const OFFLOADED_MEDIA_HINT_TEXT = "[DSH \u56FE\u50CF\u67E5\u770B\u63D0\u793A\uFF1A\u4EC5\u5F53\u4F60\u65E0\u6CD5\u76F4\u63A5\u770B\u5230\u56FE\u50CF\u50CF\u7D20\u4E14\u7ED3\u679C\u88AB agy \u5378\u8F7D\u4E3A `[Resource offloaded to file://.../.system_generated/steps/.../media_*]` \u65F6\uFF0C\u624D\u8C03\u7528\u539F\u751F `read_file` \u53EA\u8BFB\u6253\u5F00\u8BE5\u843D\u76D8\u56FE\u7247\u8DEF\u5F84\u67E5\u770B\u50CF\u7D20\uFF0C\u4E0D\u8981\u91CD\u590D\u8C03\u7528 DSH `read_image`\u3002]";
export type ImageReader = (ref: ImageAttachmentRef, signal?: AbortSignal) => Promise<StoredImageAttachment>;
export interface ImageContentOptions {
    readImage?: ImageReader;
    supported: boolean;
    signal?: AbortSignal;
}
export declare function textBlock(text: string): ContentBlock;
export declare function encodeMessage(message: RequestMessage): string;
export declare function imageContent(block: ImageBlock, options: ImageContentOptions): Promise<ContentBlock>;
export declare function appendMessageContent(content: ContentBlock[], messages: readonly RequestMessage[], options: ImageContentOptions): Promise<void>;
export declare function buildToolResultContent(blocks: readonly DshContentBlock[], options: ImageContentOptions): Promise<McpCallToolResult['content']>;
/**
 * 将工具续轮步间到达的宿主事件/上下文消息编码为可随 MCP 工具回包附带透传的内容块。
 *
 * 使用 `<dsh-mid-turn-events>` 显式隔离边界，并保留标准的 `<dsh-message role="...">` 编码；
 * 若步间通知附带图像块，同步转为 MCP image content block 一并透传。
 */
export declare function buildMidTurnHostContent(messages: readonly RequestMessage[], options: ImageContentOptions): Promise<McpCallToolResult['content']>;
