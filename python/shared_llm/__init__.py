"""
@shared/llm-providers - Unified LLM provider interface

Example usage:
    from shared_llm import create_provider

    provider = create_provider('anthropic', api_key='...')
    response = await provider.chat([
        {'role': 'user', 'content': 'Hello!'}
    ])
"""

from .types import (
    Message,
    ChatOptions,
    ChatResponse,
    ChatChunk,
    LLMProvider,
    ProviderConfig,
)
from .registry import create_provider
from .fallback import create_fallback_chain
from .errors import LLMError, RateLimitError, AuthenticationError

__all__ = [
    "Message",
    "ChatOptions",
    "ChatResponse",
    "ChatChunk",
    "LLMProvider",
    "ProviderConfig",
    "create_provider",
    "create_fallback_chain",
    "LLMError",
    "RateLimitError",
    "AuthenticationError",
]
