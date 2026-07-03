import styles from "./Marquee.module.css";

// Language-independent — technology names stay the same in ES and EN, so
// this list lives beside the component instead of the bilingual content data.
const TECH_ITEMS = [
  "Swift",
  "TypeScript",
  "Node.js",
  "SwiftUI",
  "Vue.js",
  "Laravel",
  "PostgreSQL",
  "Android",
  "C#",
  "ESP32",
  "MongoDB",
  "Firebase",
  "Express",
  "SQL Server",
];

const TRACK_TEXT = `${TECH_ITEMS.join(" ✦ ")} ✦`;

export function Marquee() {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        <span className={styles.item}>{TRACK_TEXT}</span>
        <span className={styles.item} aria-hidden="true">
          {TRACK_TEXT}
        </span>
      </div>
    </div>
  );
}
