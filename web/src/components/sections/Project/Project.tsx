"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionKicker } from "@/components/ui/SectionKicker/SectionKicker";
import styles from "./Project.module.css";

export function Project() {
  const { t } = useLanguage();

  return (
    <section id="project" className={styles.project}>
      <Reveal>
        <SectionKicker index={3} label={t.proj.kicker} marginBottom={26} />
      </Reveal>
      <Reveal className={styles.card}>
        <div className={styles.glow} />
        <div className={styles.grid}>
          <div>
            <div className={styles.award}>
              <span className={styles.awardIcon}>🏆</span>
              <span className={styles.awardText}>{t.proj.award}</span>
            </div>
            <h2 className={styles.title}>{t.proj.title}</h2>
            <p className={styles.description}>{t.proj.desc}</p>
            <div className={styles.techRow}>
              {t.proj.tech.map((tag) => (
                <span key={tag} className={styles.techTag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className={styles.featureList}>
            {t.proj.features.map((feature) => (
              <div key={feature} className={styles.featureItem}>
                <span className={styles.featureDot} />
                <span className={styles.featureText}>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
