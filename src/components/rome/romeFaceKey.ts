const FACE_KEYS = new Map<string, string>([
  ['anthropic', 'claude'],
  ['claude', 'claude'],
  ['openai', 'gpt'],
  ['gpt', 'gpt'],
  ['codex', 'gpt'],
  ['deepseek', 'ds'],
  ['ds', 'ds'],
  ['qwen', 'qwen'],
  ['kimi', 'kimi'],
  ['moonshot', 'kimi'],
  ['minimax', 'minimax'],
  ['gemini', 'gemini'],
  ['gemma', 'gemini'],
  ['aistudio', 'gemini'],
  ['vertex', 'gemini'],
  ['antigravity', 'gemini'],
  ['google-ultra', 'gemini'],
  ['xai', 'grok'],
  ['grok', 'grok'],
  ['zhipu', 'glm'],
  ['glm', 'glm'],
  ['volc', 'doubao'],
  ['volcengine', 'doubao'],
  ['doubao', 'doubao'],
  ['seed', 'doubao'],
]);

export function romeFaceKey(provider: string): string | null {
  return FACE_KEYS.get(provider.trim().toLowerCase()) ?? null;
}

export function romeFaceInitial(provider: string): string {
  const value = provider.trim();
  return value ? Array.from(value)[0]!.toUpperCase() : '';
}

export function romeFaceState(flags: { disabled: boolean; problem: boolean; refreshing: boolean }) {
  if (flags.disabled) return 'disabled';
  if (flags.problem) return 'error';
  return flags.refreshing ? 'busy' : 'idle';
}
