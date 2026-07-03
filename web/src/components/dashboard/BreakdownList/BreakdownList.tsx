import type { BreakdownRow } from "@/lib/db/visits";
import styles from "./BreakdownList.module.css";

export function BreakdownList({ title, rows }: { title: string; rows: BreakdownRow[] }) {
  return (
    <div className={styles.block}>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {rows.length === 0 && <li className={styles.empty}>Sin datos todavía.</li>}
        {rows.map((row) => (
          <li key={row.key} className={styles.row}>
            <span className={styles.key}>{row.key}</span>
            <span className={styles.count}>{row.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
