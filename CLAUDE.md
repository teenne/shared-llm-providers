# CLAUDE.md

AI assistant guidance for @shared/llm-providers

## Build Commands

```bash
npm install     # Install dependencies
npm run build   # Build TypeScript
npm test        # Run tests
npm run lint    # Run linter
```

## Architecture

```
src/
├── index.ts              # Main exports
├── types.ts              # TypeScript types
├── core/
│   ├── registry.ts       # Provider factory
│   └── errors.ts         # Error classes
├── providers/
│   ├── openai.ts         # OpenAI provider (TODO)
│   ├── anthropic.ts      # Anthropic provider (TODO)
│   └── ollama.ts         # Ollama provider (TODO)
└── utils/
    ├── fallback.ts       # Fallback chain
    ├── retry.ts          # Retry with backoff
    └── rate-limit.ts     # Rate limiting (TODO)
```

## Key Concepts

- **Provider**: Implements LLMProvider interface for a specific API
- **Message**: OpenAI-compatible message format (system/user/assistant)
- **Fallback Chain**: Try providers in order until one succeeds
- **Retry**: Automatic retry with exponential backoff

## Provider Implementation

Each provider must implement:
- `chat(messages, options)` - Standard completion
- `stream(messages, options)` - Streaming completion
- `isAvailable()` - Health check

## Spec Reference

Full specification: https://github.com/teenne/coordination/blob/main/candidates/shared-llm-providers.md

## Testing

Tests use Vitest. Run with `npm test`.

Use the mock provider for testing:
```typescript
const provider = createProvider('mock', {});
```

## Recommended Plugins

Install these Claude Code plugins for optimal development experience:

```bash
# oh-my-claudecode - Multi-agent orchestration (27 agents, 28 skills)
/plugin marketplace add https://github.com/Yeachan-Heo/oh-my-claudecode
/plugin install oh-my-claudecode
/oh-my-claudecode:omc-setup

# frontend-design - Production-grade UI/UX (official Anthropic plugin)
/plugin marketplace add anthropics/claude-code
/plugin install frontend-design@claude-code-plugins
```
