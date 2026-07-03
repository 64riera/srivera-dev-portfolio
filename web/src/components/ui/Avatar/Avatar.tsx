import Image from "next/image";
import styles from "./Avatar.module.css";

const AVATAR_SRC = "/avatar.png";
const AVATAR_ALT = "Sergio Rivera";

function AvatarPhoto({ className }: { className: string }) {
  return (
    <div className={`${styles.photo} ${className}`}>
      <Image
        src={AVATAR_SRC}
        alt={AVATAR_ALT}
        fill
        sizes="(max-width: 860px) 104px, 360px"
        style={{ objectFit: "cover", objectPosition: "50% 22%" }}
        priority
      />
    </div>
  );
}

export function AvatarMobile() {
  return (
    <div className={styles.mobileWrap}>
      <div className={styles.mobileGlow} />
      <div className={styles.mobileRing} />
      <AvatarPhoto className={styles.mobilePhoto} />
    </div>
  );
}

export function AvatarDesktop({ floatChip }: { floatChip: string }) {
  return (
    <div className={styles.desktopContainer}>
      <div className={styles.desktopFrame}>
        <div className={styles.desktopGlow} />
        <div className={styles.desktopRingSpin} />
        <div className={styles.desktopRingSpinRev} />
        <div className={styles.desktopRingStatic} />
        <AvatarPhoto className={styles.desktopPhoto} />
        <div className={styles.floatChip}>
          <span className={styles.floatDot}>●</span> {floatChip}
        </div>
      </div>
    </div>
  );
}
