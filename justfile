# validate CLI justfile
# Run `just` to see available commands

# Default recipe - show help
default:
    @just --list

# --- Development commands ---

# Install all dependencies
install:
    bun install

# Run all tests
test:
    bun test

# Run tests with coverage
test-coverage:
    bun test --coverage

# Lint all files
lint:
    bun run lint

# Lint and fix issues
lint-fix:
    bun run lint:fix

# Type check
typecheck:
    bun run typecheck

# Run the CLI
run *args:
    bun run src/index.ts {{args}}

# --- CI commands ---

# Run all CI checks (lint, typecheck, test)
ci: lint typecheck test