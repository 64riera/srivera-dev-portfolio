"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import { ProjectGallery } from "@/components/projects/ProjectGallery/ProjectGallery";
import styles from "./ProjectDetailBody.module.css";

interface ProjectDetailBodyProps {
  slug: string;
}

export function ProjectDetailBody({ slug }: ProjectDetailBodyProps) {
  const { t } = useLanguage();
  const item = t.proj.items.find((project) => project.slug === slug);

  if (!item) return null;

  return (
    <article className={styles.project}>
      {item.image ? (
        <div className={styles.media}>
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(max-width: 860px) 100vw, 1160px"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
      ) : null}
      <div className={styles.body}>
        {item.award ? (
          <div className={styles.award}>
            <span className={styles.awardIcon}>🏆</span>
            <span className={styles.awardText}>{item.award}</span>
          </div>
        ) : null}
        <h1 className={styles.title}>{item.title}</h1>
        <p className={styles.description}>{item.desc}</p>
        {item.link ? (
          <a
            href={item.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {item.link.label}
          </a>
        ) : null}
        {item.detail?.map((paragraph) => (
          <p key={paragraph} className={styles.detail}>
            {paragraph}
          </p>
        ))}
        {item.tech.length > 0 ? (
          <div className={styles.techRow}>
            {item.tech.map((tag) => (
              <span key={tag} className={styles.techTag}>
                {tag}
              </span>
            ))}
          </div>
        ) : null}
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
      {item.gallery ? <ProjectGallery images={item.gallery} /> : null}
    </article>
  );
}
