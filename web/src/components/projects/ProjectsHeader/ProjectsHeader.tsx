"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import styles from "./ProjectsHeader.module.css";

export function ProjectsHeader() {
  const { t, langActive, langOther, toggleLang } = useLanguage();

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <span className={styles.dot} />
        <span className={styles.brandText}>
          SR<span className={styles.brandSuffix}>.dev</span>
        </span>
      </Link>
      <div className={styles.actions}>
        <Link href="/" className={styles.back}>
          {t.proj.backLabel}
        </Link>
        <button type="button" onClick={toggleLang} className={styles.langButton}>
          <span className={styles.langActive}>{langActive}</span>
          <span className={styles.langSeparator}>/</span>
          <span className={styles.langSeparator}>{langOther}</span>
        </button>
      </div>
    </header>
  );
}
