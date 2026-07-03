"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionKicker } from "@/components/ui/SectionKicker/SectionKicker";
import styles from "./Experience.module.css";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className={styles.experience}>
      <Reveal>
        <SectionKicker index={2} label={t.exp.kicker} />
      </Reveal>
      <Reveal as="h2" className={styles.title}>
        {t.exp.title}
      </Reveal>
      <div className={styles.timeline}>
        {t.exp.roles.map((role) => (
          <Reveal key={`${role.company}-${role.period}`} className={styles.row}>
            <div>
              <div className={styles.period}>{role.period}</div>
              <div className={styles.tag}>{role.tag}</div>
            </div>
            <div>
              <h3 className={styles.role}>{role.role}</h3>
              <div className={styles.company}>@ {role.company}</div>
              <ul className={styles.bulletList}>
                {role.bullets.map((bullet) => (
                  <li key={bullet} className={styles.bulletItem}>
                    <span className={styles.bulletMarker}>▹</span>
                    <span className={styles.bulletText}>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
        <div className={styles.timelineEnd} />
      </div>
    </section>
  );
}
