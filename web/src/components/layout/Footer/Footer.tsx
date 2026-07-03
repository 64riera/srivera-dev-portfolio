"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import styles from "./Footer.module.css";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>
        © {year} Sergio Rivera · {t.footer.built}
      </span>
      <a href="#top" className={styles.top}>
        {t.footer.top} ↑
      </a>
    </footer>
  );
}
