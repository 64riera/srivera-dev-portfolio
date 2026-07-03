"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ProjectImage } from "@/data/content";
import styles from "./ProjectGallery.module.css";

interface ProjectGalleryProps {
  images: ProjectImage[];
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((index: number) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setActiveIndex(index);
  }, []);

  const close = useCallback(() => {
    setActiveIndex(null);
    triggerRef.current?.focus();
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length,
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, showPrevious, showNext]);

  if (images.length === 0) return null;

  const active = activeIndex === null ? null : images[activeIndex];

  return (
    <div className={styles.gallery}>
      <div className={styles.grid}>
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className={styles.thumb}
            onClick={() => open(index)}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 50vw, 280px"
              style={{ objectFit: "cover" }}
            />
          </button>
        ))}
      </div>

      {active ? (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={active.alt}>
          <button
            type="button"
            className={styles.backdrop}
            aria-hidden="true"
            tabIndex={-1}
            onClick={close}
          />
          <button
            type="button"
            ref={closeButtonRef}
            className={styles.close}
            onClick={close}
            aria-label={t.proj.closeLabel}
          >
            ✕
          </button>
          {images.length > 1 ? (
            <button
              type="button"
              className={styles.prev}
              onClick={showPrevious}
              aria-label={t.proj.prevLabel}
            >
              ‹
            </button>
          ) : null}
          <div className={styles.imageWrap}>
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
          {images.length > 1 ? (
            <button
              type="button"
              className={styles.next}
              onClick={showNext}
              aria-label={t.proj.nextLabel}
            >
              ›
            </button>
          ) : null}
          <span className={styles.counter}>
            {activeIndex! + 1} / {images.length}
          </span>
        </div>
      ) : null}
    </div>
  );
}
