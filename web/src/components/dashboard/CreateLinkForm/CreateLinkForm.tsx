"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import styles from "./CreateLinkForm.module.css";

export function CreateLinkForm() {
  const router = useRouter();
  const [label, setLabel] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!label.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label }),
      });
      if (!response.ok) {
        setError("No se pudo crear el link.");
        return;
      }
      setLabel("");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="Etiqueta (ej. Reclutador de Google)"
        value={label}
        onChange={(event) => setLabel(event.target.value)}
      />
      <button type="submit" className={styles.submit} disabled={submitting}>
        {submitting ? "Creando..." : "Crear link"}
      </button>
      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}
