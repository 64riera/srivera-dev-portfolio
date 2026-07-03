"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionKicker } from "@/components/ui/SectionKicker/SectionKicker";
import styles from "./About.module.css";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className={styles.about}>
      <Reveal>
        <SectionKicker index={1} label={t.about.kicker} marginBottom={26} />
      </Reveal>
      <div className={styles.grid}>
        <Reveal as="h2" className={styles.title}>
          {t.about.title}
        </Reveal>
        <Reveal delay={120}>
          <p className={styles.paragraphPrimary}>{t.about.p1}</p>
          <p className={styles.paragraphSecondary}>{t.about.p2}</p>
          <div className={styles.langRow}>
            <div className={styles.langCard}>
              <div className={styles.langCardLabel}>{t.about.langLabel}</div>
              <div className={styles.langCardValue}>🇲🇽 {t.about.esLvl}</div>
            </div>
            <div className={styles.langCard}>
              <div className={styles.langCardLabel}>{t.about.langLabel}</div>
              <div className={styles.langCardValue}>🌐 {t.about.enLvl}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
