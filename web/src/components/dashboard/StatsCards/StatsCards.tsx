import type { VisitSummary } from "@/lib/db/visits";
import styles from "./StatsCards.module.css";

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}

export function StatsCards({ summary }: { summary: VisitSummary }) {
  const cards = [
    { label: "Visitas totales", value: String(summary.totalVisits) },
    { label: "Visitantes únicos", value: String(summary.uniqueVisitors) },
    { label: "Visitas recurrentes", value: String(summary.returningVisits) },
    { label: "Duración promedio", value: formatDuration(summary.avgDurationSeconds) },
    { label: "Visitas hoy", value: String(summary.visitsToday) },
    { label: "Visitas esta semana", value: String(summary.visitsThisWeek) },
  ];

  return (
    <div className={styles.grid}>
      {cards.map((card) => (
        <div key={card.label} className={styles.card}>
          <span className={styles.value}>{card.value}</span>
          <span className={styles.label}>{card.label}</span>
        </div>
      ))}
    </div>
  );
}
