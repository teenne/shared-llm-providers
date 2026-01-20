"""Fallback chain implementation."""

from typing import AsyncIterator, Optional

from .types import LLMProvider, Message, ChatOptions, ChatResponse, ChatChunk
from .errors import LLMError


class FallbackChain:
    """Fallback chain of providers."""

    def __init__(self, providers: list[LLMProvider]) -> None:
        if not providers:
            raise ValueError("At least one provider is required")
        self._providers = providers

    @property
    def name(self) -> str:
        names = ", ".join(p.name for p in self._providers)
        return f"fallback({names})"

    @property
    def models(self) -> list[str]:
        return [model for p in self._providers for model in p.models]

    async def chat(
        self, messages: list[Message], options: Optional[ChatOptions] = None
    ) -> ChatResponse:
        last_error: Optional[Exception] = None

        for provider in self._providers:
            try:
                if await provider.is_available():
                    return await provider.chat(messages, options)
            except Exception as e:
                last_error = e
                continue

        if last_error:
            raise last_error
        raise LLMError("All providers failed", "fallback")

    async def stream(
        self, messages: list[Message], options: Optional[ChatOptions] = None
    ) -> AsyncIterator[ChatChunk]:
        last_error: Optional[Exception] = None

        for provider in self._providers:
            try:
                if await provider.is_available():
                    async for chunk in provider.stream(messages, options):
                        yield chunk
                    return
            except Exception as e:
                last_error = e
                continue

        if last_error:
            raise last_error
        raise LLMError("All providers failed", "fallback")

    async def is_available(self) -> bool:
        for provider in self._providers:
            if await provider.is_available():
                return True
        return False


def create_fallback_chain(providers: list[LLMProvider]) -> LLMProvider:
    """Create a fallback chain of providers."""
    return FallbackChain(providers)  # type: ignore
