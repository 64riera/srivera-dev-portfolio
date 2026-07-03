import type { VisitDetail } from "@/lib/db/visits";
import styles from "./VisitDetailList.module.css";

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}

export function VisitDetailList({ visits }: { visits: VisitDetail[] }) {
  if (visits.length === 0) {
    return <p className={styles.empty}>Este link todavía no ha sido visitado.</p>;
  }

  return (
    <ul className={styles.list}>
      {visits.map((visit) => (
        <li key={visit.id} className={styles.visit}>
          <div className={styles.meta}>
            <span>{new Date(visit.startedAt).toLocaleString()}</span>
            <span>{formatDuration(visit.durationSeconds)}</span>
            <span>{visit.maxScrollPercent}% scroll</span>
            <span>
              {[visit.deviceType, visit.browser, visit.os].filter(Boolean).join(" · ") || "—"}
            </span>
            <span>
              {[visit.ipCity, visit.ipCountry].filter(Boolean).join(", ") ||
                "Ubicación desconocida"}
            </span>
          </div>
          {visit.sections.length > 0 && (
            <div className={styles.sections}>
              {visit.sections.map((section) => (
                <span key={section.section} className={styles.sectionTag}>
                  {section.section} · {section.timeSeconds}s
                </span>
              ))}
            </div>
          )}
          {visit.pages.length > 0 && (
            <p className={styles.pages}>
              Páginas: {visit.pages.map((page) => page.path).join(" → ")}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
