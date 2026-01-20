import type { LLMProvider, Message, ChatOptions, ChatResponse, ChatChunk } from '../types';
import { RateLimitError, LLMError } from '../core/errors';

export interface RetryOptions {
  /** Maximum number of retries */
  maxRetries?: number;
  /** Initial delay in milliseconds */
  initialDelay?: number;
  /** Maximum delay in milliseconds */
  maxDelay?: number;
  /** Error types to retry on */
  retryOn?: Array<'rate_limit' | 'server_error' | 'timeout'>;
}

const DEFAULT_OPTIONS: Required<RetryOptions> = {
  maxRetries: 3,
  initialDelay: 1000,
  maxDelay: 30000,
  retryOn: ['rate_limit', 'server_error', 'timeout'],
};

/**
 * Wrap a provider with automatic retry logic
 */
export function withRetry(
  provider: LLMProvider,
  options: RetryOptions = {}
): LLMProvider {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  async function executeWithRetry<T>(
    operation: () => Promise<T>
  ): Promise<T> {
    let lastError: Error | null = null;
    let delay = opts.initialDelay;

    for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        if (!shouldRetry(lastError, opts.retryOn)) {
          throw lastError;
        }

        if (attempt < opts.maxRetries) {
          // Use retry-after header if available
          if (lastError instanceof RateLimitError && lastError.retryAfter) {
            delay = lastError.retryAfter * 1000;
          }

          await sleep(delay + Math.random() * 1000); // Add jitter
          delay = Math.min(delay * 2, opts.maxDelay);
        }
      }
    }

    throw lastError ?? new Error('Retry failed');
  }

  return {
    ...provider,
    name: `retry(${provider.name})`,

    async chat(messages: Message[], chatOptions?: ChatOptions): Promise<ChatResponse> {
      return executeWithRetry(() => provider.chat(messages, chatOptions));
    },

    async *stream(messages: Message[], chatOptions?: ChatOptions): AsyncIterable<ChatChunk> {
      // For streaming, we retry the entire stream on failure
      let lastError: Error | null = null;
      let delay = opts.initialDelay;

      for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
        try {
          yield* provider.stream(messages, chatOptions);
          return;
        } catch (error) {
          lastError = error instanceof Error ? error : new Error(String(error));

          if (!shouldRetry(lastError, opts.retryOn)) {
            throw lastError;
          }

          if (attempt < opts.maxRetries) {
            await sleep(delay + Math.random() * 1000);
            delay = Math.min(delay * 2, opts.maxDelay);
          }
        }
      }

      throw lastError ?? new Error('Retry failed');
    },
  };
}

function shouldRetry(
  error: Error,
  retryOn: Array<'rate_limit' | 'server_error' | 'timeout'>
): boolean {
  if (error instanceof RateLimitError && retryOn.includes('rate_limit')) {
    return true;
  }
  if (error instanceof LLMError) {
    if (error.statusCode && error.statusCode >= 500 && retryOn.includes('server_error')) {
      return true;
    }
  }
  if (error.message.includes('timeout') && retryOn.includes('timeout')) {
    return true;
  }
  return false;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
