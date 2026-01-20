# Contributing to @shared/llm-providers

Thank you for your interest in contributing!

## Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/teenne/shared-llm-providers.git
   cd shared-llm-providers
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run tests:
   ```bash
   npm test
   ```

4. Build:
   ```bash
   npm run build
   ```

## Adding a New Provider

1. Create `src/providers/{provider}.ts`
2. Implement the `LLMProvider` interface
3. Add to registry in `src/core/registry.ts`
4. Add tests and documentation

## Code Style

- Use TypeScript strict mode
- Follow existing code patterns
- Add tests for new features
- Update documentation as needed

## Pull Request Process

1. Create a feature branch from `main`
2. Make your changes
3. Run tests and linting
4. Submit a PR with a clear description

## Reporting Issues

Please include:
- Node.js version
- Package version
- Provider being used
- Minimal reproduction example
