import { expect, test } from 'bun:test';
import { romeFaceInitial, romeFaceKey } from '@/components/rome/romeFaceKey';

test('maps supported provider aliases to Rome face assets', () => {
  expect(romeFaceKey('openai')).toBe('gpt');
  expect(romeFaceKey('deepseek')).toBe('ds');
  expect(romeFaceKey('volc')).toBe('doubao');
  expect(romeFaceKey(' VolcEngine ')).toBe('doubao');
});

test('returns a stable initial for an unknown provider', () => {
  expect(romeFaceKey('some-provider')).toBeNull();
  expect(romeFaceInitial('some-provider')).toBe('S');
  expect(romeFaceInitial('')).toBe('');
});
