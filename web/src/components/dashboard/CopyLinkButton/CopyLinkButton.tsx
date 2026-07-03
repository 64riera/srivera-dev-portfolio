"use client";

import { useState } from "react";
import styles from "./CopyLinkButton.module.css";

export function CopyLinkButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    const url = `${window.location.origin}/r/${code}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" className={styles.button} onClick={handleClick}>
      {copied ? "¡Copiado!" : "Copiar link"}
    </button>
  );
}
