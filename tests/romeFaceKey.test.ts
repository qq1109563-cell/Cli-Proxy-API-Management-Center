import { expect, test } from 'bun:test';
import { romeFaceInitial, romeFaceKey, romeFaceState } from '@/components/rome/romeFaceKey';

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

test('disabled and sign-in problems take precedence over a refresh', () => {
  expect(romeFaceState({ disabled: true, problem: true, refreshing: true })).toBe('disabled');
  expect(romeFaceState({ disabled: false, problem: true, refreshing: true })).toBe('error');
  expect(romeFaceState({ disabled: false, problem: false, refreshing: true })).toBe('busy');
  expect(romeFaceState({ disabled: false, problem: false, refreshing: false })).toBe('idle');
});
