"use client";

import { useState } from "react";
import styles from "./RefreshContentButton.module.css";

type Status = "idle" | "loading" | "success" | "error";

const LABELS: Record<Status, string> = {
  idle: "Actualizar contenido",
  loading: "Actualizando…",
  success: "¡Actualizado!",
  error: "Error al actualizar",
};

export function RefreshContentButton() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleClick() {
    setStatus("loading");
    try {
      const response = await fetch("/api/admin/notion/revalidate", { method: "POST" });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 2500);
    }
  }

  return (
    <button
      type="button"
      className={styles.button}
      onClick={handleClick}
      disabled={status === "loading"}
    >
      {LABELS[status]}
    </button>
  );
}
