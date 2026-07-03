"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionKicker } from "@/components/ui/SectionKicker/SectionKicker";
import styles from "./Education.module.css";

export function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" className={styles.education}>
      <Reveal>
        <SectionKicker index={5} label={t.edu.kicker} />
      </Reveal>
      <Reveal as="h2" className={styles.title}>
        {t.edu.title}
      </Reveal>
      <div className={styles.grid}>
        {t.edu.items.map((item) => (
          <Reveal key={item.degree} className={styles.card}>
            <div className={styles.tag}>{item.tag}</div>
            <h3 className={styles.degree}>{item.degree}</h3>
            <div className={styles.school}>{item.school}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
