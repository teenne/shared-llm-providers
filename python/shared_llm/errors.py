"""Error classes for LLM providers."""

from typing import Optional


class LLMError(Exception):
    """Base error for LLM operations."""

    def __init__(
        self, message: str, provider: str, status_code: Optional[int] = None
    ) -> None:
        super().__init__(message)
        self.provider = provider
        self.status_code = status_code


class RateLimitError(LLMError):
    """Rate limit exceeded error."""

    def __init__(
        self, message: str, provider: str, retry_after: Optional[int] = None
    ) -> None:
        super().__init__(message, provider, 429)
        self.retry_after = retry_after


class AuthenticationError(LLMError):
    """Authentication error."""

    def __init__(self, message: str, provider: str) -> None:
        super().__init__(message, provider, 401)
