"""Provider registry and factory."""

from typing import AsyncIterator, Optional

from .types import (
    LLMProvider,
    ProviderConfig,
    Message,
    ChatOptions,
    ChatResponse,
    ChatChunk,
    Usage,
)


class MockProvider:
    """Mock provider for testing."""

    @property
    def name(self) -> str:
        return "mock"

    @property
    def models(self) -> list[str]:
        return ["mock-model"]

    async def chat(
        self, messages: list[Message], options: Optional[ChatOptions] = None
    ) -> ChatResponse:
        return ChatResponse(
            id="mock-id",
            content="Mock response",
            role="assistant",
            model="mock-model",
            usage=Usage(prompt_tokens=10, completion_tokens=5, total_tokens=15),
            finish_reason="stop",
        )

    async def stream(
        self, messages: list[Message], options: Optional[ChatOptions] = None
    ) -> AsyncIterator[ChatChunk]:
        yield ChatChunk(id="mock-id", delta="Mock ")
        yield ChatChunk(id="mock-id", delta="response", finish_reason="stop")

    async def is_available(self) -> bool:
        return True


def create_provider(
    name: str,
    api_key: Optional[str] = None,
    base_url: Optional[str] = None,
    default_model: Optional[str] = None,
    **kwargs: object,
) -> LLMProvider:
    """Create an LLM provider instance."""
    config = ProviderConfig(
        api_key=api_key,
        base_url=base_url,
        default_model=default_model,
    )

    if name == "mock":
        return MockProvider()  # type: ignore
    elif name == "openai":
        raise NotImplementedError("OpenAI provider not yet implemented")
    elif name == "anthropic":
        raise NotImplementedError("Anthropic provider not yet implemented")
    elif name == "ollama":
        raise NotImplementedError("Ollama provider not yet implemented")
    else:
        raise ValueError(f"Unknown provider: {name}")
