import styles from "./layout.module.css";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <span className={styles.brand}>Panel de analíticas</span>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
