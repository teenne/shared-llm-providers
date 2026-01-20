/**
 * Base error for LLM operations
 */
export class LLMError extends Error {
  readonly provider: string;
  readonly statusCode?: number;

  constructor(message: string, provider: string, statusCode?: number) {
    super(message);
    this.name = 'LLMError';
    this.provider = provider;
    this.statusCode = statusCode;
  }
}

/**
 * Rate limit exceeded error
 */
export class RateLimitError extends LLMError {
  readonly retryAfter?: number;

  constructor(message: string, provider: string, retryAfter?: number) {
    super(message, provider, 429);
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
  }
}

/**
 * Authentication error
 */
export class AuthenticationError extends LLMError {
  constructor(message: string, provider: string) {
    super(message, provider, 401);
    this.name = 'AuthenticationError';
  }
}

/**
 * Invalid request error
 */
export class InvalidRequestError extends LLMError {
  constructor(message: string, provider: string) {
    super(message, provider, 400);
    this.name = 'InvalidRequestError';
  }
}
