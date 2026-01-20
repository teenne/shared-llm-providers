/**
 * Message content part for multimodal messages
 */
export interface ContentPart {
  type: 'text' | 'image_url';
  text?: string;
  image_url?: { url: string };
}

/**
 * Chat message (OpenAI-compatible format)
 */
export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string | ContentPart[];
}

/**
 * Tool definition for function calling
 */
export interface Tool {
  type: 'function';
  function: {
    name: string;
    description?: string;
    parameters?: Record<string, unknown>;
  };
}

/**
 * Tool call from the model
 */
export interface ToolCall {
  id: string;
  type: 'function';
  function: {
    name: string;
    arguments: string;
  };
}

/**
 * Chat completion options
 */
export interface ChatOptions {
  /** Provider-specific model name */
  model?: string;
  /** Temperature (0-2, default 1) */
  temperature?: number;
  /** Max response tokens */
  maxTokens?: number;
  /** Nucleus sampling */
  topP?: number;
  /** Stop sequences */
  stop?: string[];
  /** Tools for function calling */
  tools?: Tool[];
  /** Tool choice preference */
  toolChoice?: 'auto' | 'required' | { name: string };
}

/**
 * Chat completion response
 */
export interface ChatResponse {
  id: string;
  content: string;
  role: 'assistant';
  model: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  toolCalls?: ToolCall[];
  finishReason: 'stop' | 'length' | 'tool_calls' | 'content_filter';
}

/**
 * Streaming chat chunk
 */
export interface ChatChunk {
  id: string;
  delta: string;
  finishReason?: string;
}

/**
 * Base provider configuration
 */
export interface ProviderConfig {
  apiKey?: string;
  baseUrl?: string;
  defaultModel?: string;
  timeout?: number;
  organization?: string;
}

/**
 * LLM Provider interface
 */
export interface LLMProvider {
  /** Provider name */
  readonly name: string;
  /** Available models */
  readonly models: string[];

  /** Standard chat completion */
  chat(messages: Message[], options?: ChatOptions): Promise<ChatResponse>;

  /** Streaming chat completion */
  stream(messages: Message[], options?: ChatOptions): AsyncIterable<ChatChunk>;

  /** Token counting (optional) */
  countTokens?(text: string, model?: string): number;

  /** Health check */
  isAvailable(): Promise<boolean>;
}
