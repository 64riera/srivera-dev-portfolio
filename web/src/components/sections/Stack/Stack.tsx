"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionKicker } from "@/components/ui/SectionKicker/SectionKicker";
import styles from "./Stack.module.css";

export function Stack() {
  const { t } = useLanguage();

  return (
    <section id="stack" className={styles.stack}>
      <Reveal>
        <SectionKicker index={4} label={t.stack.kicker} />
      </Reveal>
      <Reveal as="h2" className={styles.title}>
        {t.stack.title}
      </Reveal>
      <div className={styles.grid}>
        {t.stack.groups.map((group) => (
          <Reveal key={group.name} className={styles.card}>
            <div className={styles.cardName}>{group.name}</div>
            <div className={styles.itemRow}>
              {group.items.map((item) => (
                <span key={item} className={styles.item}>
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
