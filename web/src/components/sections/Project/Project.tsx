"use client";

import Image from "next/image";
import Link from "next/link";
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
      <Reveal as="h2" className={styles.title}>
        {t.proj.title}
      </Reveal>
      <div className={styles.list}>
        {t.proj.items.map((item) => (
          <Reveal
            key={item.slug}
            as={Link}
            href={`/projects/${item.slug}`}
            className={styles.card}
          >
            <div className={styles.glow} />
            {item.image ? (
              <div className={styles.thumb}>
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 1160px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            ) : null}
            <div className={styles.grid}>
              <div>
                {item.award ? (
                  <div className={styles.award}>
                    <span className={styles.awardIcon}>🏆</span>
                    <span className={styles.awardText}>{item.award}</span>
                  </div>
                ) : null}
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.description}>{item.desc}</p>
                {item.tech.length > 0 ? (
                  <div className={styles.techRow}>
                    {item.tech.map((tag) => (
                      <span key={tag} className={styles.techTag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
                <span className={styles.viewMore}>{t.proj.viewMore}</span>
              </div>
              {item.features.length > 0 ? (
                <div className={styles.featureList}>
                  {item.features.map((feature) => (
                    <div key={feature} className={styles.featureItem}>
                      <span className={styles.featureDot} />
                      <span className={styles.featureText}>{feature}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
