"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import type { NavContent } from "@/data/content";
import styles from "./Nav.module.css";

type NavAnchorKey = keyof Omit<NavContent, "hire">;

const NAV_ANCHORS: { href: string; key: NavAnchorKey }[] = [
  { href: "#about", key: "about" },
  { href: "#experience", key: "experience" },
  { href: "#project", key: "project" },
  { href: "#stack", key: "stack" },
];

export function Nav() {
  const { t, langActive, langOther, toggleLang } = useLanguage();

  return (
    <nav className={styles.nav}>
      <div className={styles.sheen} />
      <a href="#top" className={styles.brand}>
        <span className={styles.dot} />
        <span className={styles.brandText}>
          SR<span className={styles.brandSuffix}>.dev</span>
        </span>
      </a>
      <div className={styles.actions}>
        <div className={styles.links}>
          {NAV_ANCHORS.map(({ href, key }) => (
            <a key={key} href={href} className={styles.link}>
              {t.nav[key]}
            </a>
          ))}
        </div>
        <button type="button" onClick={toggleLang} className={styles.langButton}>
          <span className={styles.langActive}>{langActive}</span>
          <span className={styles.langSeparator}>/</span>
          <span className={styles.langSeparator}>{langOther}</span>
        </button>
        <a href="#contact" className={styles.hireButton}>
          {t.nav.hire}
        </a>
      </div>
    </nav>
  );
}
