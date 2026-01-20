import type { LLMProvider, Message, ChatOptions, ChatResponse, ChatChunk } from '../types';

export interface RateLimitOptions {
  /** Maximum requests per minute */
  requestsPerMinute?: number;
  /** Maximum tokens per minute */
  tokensPerMinute?: number;
}

/**
 * Wrap a provider with rate limiting
 */
export function withRateLimit(
  provider: LLMProvider,
  _options: RateLimitOptions = {}
): LLMProvider {
  // TODO: Implement token bucket or sliding window rate limiting
  // For now, just pass through
  return {
    ...provider,
    name: `rateLimit(${provider.name})`,

    async chat(messages: Message[], chatOptions?: ChatOptions): Promise<ChatResponse> {
      // TODO: Check rate limits before calling
      return provider.chat(messages, chatOptions);
    },

    async *stream(messages: Message[], chatOptions?: ChatOptions): AsyncIterable<ChatChunk> {
      // TODO: Check rate limits before calling
      yield* provider.stream(messages, chatOptions);
    },
  };
}
