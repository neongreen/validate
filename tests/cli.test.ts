import { describe, expect, test } from 'bun:test';
import { $ } from 'bun';

describe('validate CLI', () => {
  test('--help shows usage', async () => {
    const result = await $`bun run src/index.ts --help`.text();
    expect(result).toContain('Usage: validate');
  });

  test('--version shows version', async () => {
    const result = await $`bun run src/index.ts --version`.text();
    expect(result).toContain('0.0.1');
  });
});
