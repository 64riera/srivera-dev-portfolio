"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter/AnimatedCounter";
import { AvatarDesktop, AvatarMobile } from "@/components/ui/Avatar/Avatar";
import type { StatsContent } from "@/data/content";
import styles from "./Hero.module.css";

interface StatDefinition {
  target: number;
  labelKey: keyof StatsContent;
  suffix: { type: "plus" | "tag"; text: string } | null;
}

const STATS: StatDefinition[] = [
  { target: 7, labelKey: "s1", suffix: { type: "plus", text: "+" } },
  { target: 4, labelKey: "s2", suffix: null },
  { target: 3, labelKey: "s3", suffix: null },
  { target: 1, labelKey: "s4", suffix: { type: "tag", text: "TecNM" } },
];

const STAT_REVEAL_STEP_MS = 90;

export function Hero() {
  const { t } = useLanguage();
  const typed = useTypingEffect(t.hero.typed);

  return (
    <header id="top" className={styles.hero}>
      <div className={styles.aurora} />

      <div className={styles.grid}>
        <div>
          <div className={styles.introRow}>
            <div className={styles.introText}>
              <div className={styles.badge}>
                <span className={styles.badgeDot}>
                  <span className={styles.badgeDotCore} />
                  <span className={styles.badgeDotPulse} />
                </span>
                <span className={styles.badgeLabel}>{t.hero.badge}</span>
              </div>
              <p className={styles.greeting}>{t.hero.greeting}</p>
              <h1 className={styles.name}>
                Sergio
                <br />
                Rivera
              </h1>
            </div>
            <AvatarMobile />
          </div>

          <p className={styles.role}>{t.hero.role}</p>
          <p className={styles.sub}>{t.hero.sub}</p>

          <div className={styles.terminal}>
            <div className={styles.terminalHeader}>
              <span className={styles.terminalDot} />
              <span className={styles.terminalDot} />
              <span className={styles.terminalDot} />
              <span className={styles.terminalTitle}>zsh — sergio@dev</span>
            </div>
            <div className={styles.terminalBody}>
              <div>
                <span className={styles.terminalPrompt}>sergio@dev</span>{" "}
                <span className={styles.terminalMuted}>~ %</span> whoami
              </div>
              <div className={styles.terminalOutputLine}>
                <span className={styles.terminalMuted}>→ </span>
                <span>{typed}</span>
                <span className={styles.cursor} />
              </div>
            </div>
          </div>

          <div className={styles.ctaRow}>
            <a href="#contact" className={styles.ctaPrimary}>
              {t.hero.cta1} →
            </a>
            <a href="#experience" className={styles.ctaSecondary}>
              {t.hero.cta2}
            </a>
          </div>

          <div className={styles.metaRow}>
            <span>📍 {t.hero.loc}</span>
            <span className={styles.metaSeparator}>/</span>
            <span>🕑 GMT-6 · CST</span>
            <span className={styles.metaSeparator}>/</span>
            <span className={styles.metaStatus}>
              <span className={styles.statusDot}>
                <span className={styles.statusDotCore} />
                <span className={styles.statusDotPulse} />
              </span>
              {t.hero.remote}
            </span>
          </div>
        </div>

        <AvatarDesktop floatChip={t.hero.floatChip} />
      </div>

      <div className={styles.statGrid}>
        {STATS.map(({ target, labelKey, suffix }, index) => (
          <Reveal key={labelKey} delay={index * STAT_REVEAL_STEP_MS} className={styles.statCell}>
            <div
              className={
                suffix?.type === "tag"
                  ? `${styles.statValueRow} ${styles.statValueRowWide}`
                  : styles.statValueRow
              }
            >
              <AnimatedCounter target={target} className={styles.statValue} />
              {suffix?.type === "plus" && (
                <span className={styles.statSuffixPlus}>{suffix.text}</span>
              )}
              {suffix?.type === "tag" && (
                <span className={styles.statSuffixTag}>{suffix.text}</span>
              )}
            </div>
            <p className={styles.statLabel}>{t.stats[labelKey]}</p>
          </Reveal>
        ))}
      </div>
    </header>
  );
}
