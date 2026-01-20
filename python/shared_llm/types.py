"""Core types for LLM providers."""

from dataclasses import dataclass, field
from typing import AsyncIterator, Optional, Protocol, Union


@dataclass
class ContentPart:
    """Message content part for multimodal messages."""

    type: str  # 'text' | 'image_url'
    text: Optional[str] = None
    image_url: Optional[dict[str, str]] = None


@dataclass
class Message:
    """Chat message."""

    role: str  # 'system' | 'user' | 'assistant'
    content: Union[str, list[ContentPart]]


@dataclass
class ChatOptions:
    """Chat completion options."""

    model: Optional[str] = None
    temperature: Optional[float] = None
    max_tokens: Optional[int] = None
    top_p: Optional[float] = None
    stop: Optional[list[str]] = None


@dataclass
class Usage:
    """Token usage information."""

    prompt_tokens: int
    completion_tokens: int
    total_tokens: int


@dataclass
class ChatResponse:
    """Chat completion response."""

    id: str
    content: str
    role: str
    model: str
    usage: Usage
    finish_reason: str


@dataclass
class ChatChunk:
    """Streaming chat chunk."""

    id: str
    delta: str
    finish_reason: Optional[str] = None


@dataclass
class ProviderConfig:
    """Provider configuration."""

    api_key: Optional[str] = None
    base_url: Optional[str] = None
    default_model: Optional[str] = None
    timeout: Optional[int] = None
    organization: Optional[str] = None


class LLMProvider(Protocol):
    """LLM Provider interface."""

    @property
    def name(self) -> str:
        """Provider name."""
        ...

    @property
    def models(self) -> list[str]:
        """Available models."""
        ...

    async def chat(
        self, messages: list[Message], options: Optional[ChatOptions] = None
    ) -> ChatResponse:
        """Standard chat completion."""
        ...

    async def stream(
        self, messages: list[Message], options: Optional[ChatOptions] = None
    ) -> AsyncIterator[ChatChunk]:
        """Streaming chat completion."""
        ...

    async def is_available(self) -> bool:
        """Health check."""
        ...
