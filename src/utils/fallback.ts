import type { LLMProvider, Message, ChatOptions, ChatResponse, ChatChunk } from '../types';
import { LLMError } from '../core/errors';

/**
 * Create a fallback chain of providers
 * If one provider fails, the next one is tried
 */
export function createFallbackChain(providers: LLMProvider[]): LLMProvider {
  if (providers.length === 0) {
    throw new Error('At least one provider is required');
  }

  return {
    name: `fallback(${providers.map((p) => p.name).join(', ')})`,
    models: providers.flatMap((p) => p.models),

    async chat(messages: Message[], options?: ChatOptions): Promise<ChatResponse> {
      let lastError: Error | null = null;

      for (const provider of providers) {
        try {
          if (await provider.isAvailable()) {
            return await provider.chat(messages, options);
          }
        } catch (error) {
          lastError = error instanceof Error ? error : new Error(String(error));
          // Continue to next provider
        }
      }

      throw lastError ?? new LLMError('All providers failed', 'fallback');
    },

    async *stream(messages: Message[], options?: ChatOptions): AsyncIterable<ChatChunk> {
      let lastError: Error | null = null;

      for (const provider of providers) {
        try {
          if (await provider.isAvailable()) {
            yield* provider.stream(messages, options);
            return;
          }
        } catch (error) {
          lastError = error instanceof Error ? error : new Error(String(error));
          // Continue to next provider
        }
      }

      throw lastError ?? new LLMError('All providers failed', 'fallback');
    },

    async isAvailable(): Promise<boolean> {
      for (const provider of providers) {
        if (await provider.isAvailable()) {
          return true;
        }
      }
      return false;
    },
  };
}
