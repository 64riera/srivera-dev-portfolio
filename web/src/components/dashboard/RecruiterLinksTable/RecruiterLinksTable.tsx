import Link from "next/link";
import type { RecruiterLinkStats } from "@/lib/db/recruiterLinks";
import { CopyLinkButton } from "@/components/dashboard/CopyLinkButton/CopyLinkButton";
import styles from "./RecruiterLinksTable.module.css";

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m`;
}

export function RecruiterLinksTable({ links }: { links: RecruiterLinkStats[] }) {
  if (links.length === 0) {
    return <p className={styles.empty}>Todavía no has creado ningún link de reclutador.</p>;
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Etiqueta</th>
          <th>Visitado</th>
          <th>Visitas</th>
          <th>Tiempo total</th>
          <th>Última visita</th>
          <th>Link</th>
        </tr>
      </thead>
      <tbody>
        {links.map((link) => (
          <tr key={link.code}>
            <td>
              <Link href={`/dashboard/links/${link.code}`} className={styles.label}>
                {link.label}
              </Link>
            </td>
            <td>{link.visitCount > 0 ? "Sí" : "No"}</td>
            <td>{link.visitCount}</td>
            <td>{formatDuration(link.totalDurationSeconds)}</td>
            <td>{link.lastVisitAt ? new Date(link.lastVisitAt).toLocaleString() : "—"}</td>
            <td>
              <CopyLinkButton code={link.code} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
