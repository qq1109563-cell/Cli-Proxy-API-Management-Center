import { useTranslation } from 'react-i18next';
import claude from '@/assets/rome/claude.webp';
import gpt from '@/assets/rome/gpt.webp';
import ds from '@/assets/rome/ds.webp';
import qwen from '@/assets/rome/qwen.webp';
import kimi from '@/assets/rome/kimi.webp';
import minimax from '@/assets/rome/minimax.webp';
import gemini from '@/assets/rome/gemini.webp';
import grok from '@/assets/rome/grok.webp';
import glm from '@/assets/rome/glm.webp';
import doubao from '@/assets/rome/doubao.webp';
import trio from '@/assets/rome/trio.webp';
import styles from './RomeCrew.module.scss';

const CREW = [claude, gpt, ds, qwen, kimi, minimax, gemini, grok, glm, doubao];

/** 仪表盘顶部横幅 */
export function RomeBanner() {
  const { t } = useTranslation();
  return (
    <div className={styles.banner}>
      <p className={styles.title}>{t('rome.title')}</p>
      <div className={styles.crew} aria-hidden="true">
        {CREW.map((src, index) => (
          <img key={index} src={src} alt="" style={{ animationDelay: `${-index * 1.1}s` }} />
        ))}
      </div>
    </div>
  );
}

/** 登录页左侧（移动端为顶部）的马车 */
export function RomeHero() {
  const { t } = useTranslation();
  return (
    <div className={styles.hero}>
      <p className={styles.title}>{t('rome.title')}</p>
      <img src={trio} alt={t('rome.chariot_alt')} />
    </div>
  );
}
