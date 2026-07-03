"use client";

import Link from "next/link";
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
      <Link href="/#top" className={styles.top}>
        {t.footer.top} ↑
      </Link>
    </footer>
  );
}
