import claude from '@/assets/rome/claude_h.webp';
import gpt from '@/assets/rome/gpt_h.webp';
import qwen from '@/assets/rome/qwen_h.webp';
import kimi from '@/assets/rome/kimi_h.webp';
import minimax from '@/assets/rome/minimax_h.webp';
import gemini from '@/assets/rome/gemini_h.webp';
import grok from '@/assets/rome/grok_h.webp';
import glm from '@/assets/rome/glm_h.webp';
import styles from './RomeCrew.module.scss';

const FACES: Record<string, string> = {
  claude,
  codex: gpt,
  openai: gpt,
  qwen,
  kimi,
  minimax,
  gemini,
  aistudio: gemini,
  vertex: gemini,
  antigravity: gemini,
  'google-ultra': gemini,
  xai: grok,
  zhipu: glm,
};

/** 凭证卡片上的头像；没有对应人物的提供商不显示 */
export function RomeFace({ provider, asleep }: { provider: string; asleep?: boolean }) {
  const src = FACES[provider.trim().toLowerCase()];
  if (!src) return null;
  return <img src={src} alt="" className={styles.face} data-asleep={asleep || undefined} />;
}
