"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionKicker } from "@/components/ui/SectionKicker/SectionKicker";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/links";
import { buildMailtoUrl } from "@/lib/mailto";
import styles from "./Contact.module.css";

export function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = (form.elements.namedItem("cname") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("cemail") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("cmsg") as HTMLTextAreaElement).value.trim();

    window.location.href = buildMailtoUrl(CONTACT_EMAIL, name, email, message);
    setSent(true);
  };

  return (
    <section id="contact" className={styles.contact}>
      <Reveal className={styles.card}>
        <div className={styles.glow} />
        <div className={styles.grid}>
          <div>
            <SectionKicker index={6} label={t.contact.kicker} marginBottom={20} />
            <h2 className={styles.title}>{t.contact.title}</h2>
            <p className={styles.subtitle}>{t.contact.subtitle}</p>
            <div className={styles.socialRow}>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener" className={styles.socialLink}>
                in · LinkedIn ↗
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener" className={styles.socialLink}>
                {"</> · GitHub ↗"}
              </a>
            </div>
          </div>

          {sent ? (
            <div className={styles.sentState}>
              <span className={styles.sentIcon}>✅</span>
              <h3 className={styles.sentTitle}>{t.contact.sentTitle}</h3>
              <p className={styles.sentMessage}>{t.contact.sentMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div>
                <label htmlFor="cname" className={styles.label}>
                  {t.contact.nameLabel}
                </label>
                <input id="cname" name="cname" required className={styles.input} />
              </div>
              <div>
                <label htmlFor="cemail" className={styles.label}>
                  {t.contact.emailLabel}
                </label>
                <input id="cemail" name="cemail" type="email" required className={styles.input} />
              </div>
              <div>
                <label htmlFor="cmsg" className={styles.label}>
                  {t.contact.msgLabel}
                </label>
                <textarea id="cmsg" name="cmsg" rows={4} required className={styles.textarea} />
              </div>
              <button type="submit" className={styles.submit}>
                {t.contact.send} →
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
