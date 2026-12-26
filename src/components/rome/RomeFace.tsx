import claude from '@/assets/rome/claude_h.webp';
import gpt from '@/assets/rome/gpt_h.webp';
import qwen from '@/assets/rome/qwen_h.webp';
import kimi from '@/assets/rome/kimi_h.webp';
import minimax from '@/assets/rome/minimax_h.webp';
import gemini from '@/assets/rome/gemini_h.webp';
import grok from '@/assets/rome/grok_h.webp';
import glm from '@/assets/rome/glm_h.webp';
import ds from '@/assets/rome/ds_h.webp';
import doubao from '@/assets/rome/doubao_h.webp';
import styles from './RomeCrew.module.scss';
import { romeFaceInitial, romeFaceKey, type romeFaceState } from './romeFaceKey';

const FACES: Record<string, string> = {
  claude,
  gpt,
  ds,
  qwen,
  kimi,
  minimax,
  gemini,
  grok,
  glm,
  doubao,
};

/** 未匹配到角色时，用提供商首字母保持卡片对齐。 */
export function RomeFace({
  provider,
  state,
}: {
  provider: string;
  state: ReturnType<typeof romeFaceState>;
}) {
  const key = romeFaceKey(provider);
  const src = key ? FACES[key] : undefined;
  if (src)
    return (
      <img
        loading="lazy"
        decoding="async"
        src={src}
        alt=""
        className={styles.face}
        data-face-state={state}
      />
    );
  const initial = romeFaceInitial(provider);
  if (!initial) return null;
  return (
    <span className={styles.faceFallback} data-face-state={state} aria-hidden>
      {initial}
    </span>
  );
}
