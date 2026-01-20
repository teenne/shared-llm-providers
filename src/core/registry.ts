import type { LLMProvider, ProviderConfig } from '../types';

type ProviderName = 'openai' | 'anthropic' | 'ollama' | 'mock';

/**
 * Create an LLM provider instance
 */
export function createProvider(
  name: ProviderName,
  config: ProviderConfig
): LLMProvider {
  switch (name) {
    case 'openai':
      // Dynamic import to avoid bundling unused providers
      throw new Error('OpenAI provider not yet implemented. Import from @shared/llm-providers/openai');
    case 'anthropic':
      throw new Error('Anthropic provider not yet implemented. Import from @shared/llm-providers/anthropic');
    case 'ollama':
      throw new Error('Ollama provider not yet implemented. Import from @shared/llm-providers/ollama');
    case 'mock':
      return createMockProvider(config);
    default:
      throw new Error(`Unknown provider: ${name}`);
  }
}

/**
 * Mock provider for testing
 */
function createMockProvider(_config: ProviderConfig): LLMProvider {
  return {
    name: 'mock',
    models: ['mock-model'],

    async chat(_messages, _options) {
      return {
        id: 'mock-id',
        content: 'Mock response',
        role: 'assistant',
        model: 'mock-model',
        usage: {
          promptTokens: 10,
          completionTokens: 5,
          totalTokens: 15,
        },
        finishReason: 'stop',
      };
    },

    async *stream(_messages, _options) {
      yield { id: 'mock-id', delta: 'Mock ' };
      yield { id: 'mock-id', delta: 'response', finishReason: 'stop' };
    },

    async isAvailable() {
      return true;
    },
  };
}
