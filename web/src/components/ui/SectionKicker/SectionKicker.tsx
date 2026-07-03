import styles from "./SectionKicker.module.css";

interface SectionKickerProps {
  index: number;
  label: string;
  marginBottom?: number;
}

export function SectionKicker({ index, label, marginBottom = 12 }: SectionKickerProps) {
  const paddedIndex = String(index).padStart(2, "0");

  return (
    <div className={styles.kicker} style={{ marginBottom }}>
      {`// ${paddedIndex} — ${label}`}
    </div>
  );
}
