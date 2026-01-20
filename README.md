# @shared/llm-providers

Unified interface for OpenAI, Anthropic Claude, and Ollama LLMs with streaming, retry logic, and provider fallback.

[![npm version](https://img.shields.io/npm/v/@shared/llm-providers.svg)](https://www.npmjs.com/package/@shared/llm-providers)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Installation

```bash
# npm
npm install @shared/llm-providers

# pnpm
pnpm add @shared/llm-providers

# Python
pip install shared-llm
```

## Quick Start

### TypeScript

```typescript
import { createProvider, createFallbackChain } from '@shared/llm-providers';

// Single provider
const claude = createProvider('anthropic', {
  apiKey: process.env.ANTHROPIC_API_KEY,
  defaultModel: 'claude-3-5-sonnet-20241022',
});

const response = await claude.chat([
  { role: 'system', content: 'You are a helpful assistant.' },
  { role: 'user', content: 'Hello!' },
]);

console.log(response.content);

// Streaming
for await (const chunk of claude.stream(messages)) {
  process.stdout.write(chunk.delta);
}

// Fallback chain (Claude → OpenAI → Ollama)
const provider = createFallbackChain([
  createProvider('anthropic', { apiKey: process.env.ANTHROPIC_API_KEY }),
  createProvider('openai', { apiKey: process.env.OPENAI_API_KEY }),
  createProvider('ollama', { baseUrl: 'http://localhost:11434' }),
]);

// Automatically falls back on error or rate limit
const response = await provider.chat(messages);
```

### Retry & Rate Limiting

```typescript
import { withRetry, withRateLimit } from '@shared/llm-providers';

const provider = withRetry(createProvider('openai', config), {
  maxRetries: 3,
  initialDelay: 1000,
  retryOn: ['rate_limit', 'server_error', 'timeout'],
});
```

### Python

```python
from shared_llm import create_provider, create_fallback_chain

claude = create_provider('anthropic', api_key=os.environ['ANTHROPIC_API_KEY'])

response = await claude.chat([
    {'role': 'system', 'content': 'You are a helpful assistant.'},
    {'role': 'user', 'content': 'Hello!'},
])

print(response.content)

# Streaming
async for chunk in claude.stream(messages):
    print(chunk.delta, end='', flush=True)
```

## Supported Providers

| Provider | Models |
|----------|--------|
| OpenAI | gpt-4o, gpt-4-turbo, gpt-4, gpt-3.5-turbo |
| Anthropic | claude-3-5-sonnet, claude-3-opus, claude-3-haiku |
| Ollama | llama3.2, mistral, codellama, phi3, gemma2 |

## API Reference

See [API Documentation](https://github.com/teenne/shared-llm-providers/wiki/API) for full details.

## License

MIT
