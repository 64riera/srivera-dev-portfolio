"use client";

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import styles from "./Reveal.module.css";

type RevealOwnProps<T extends ElementType> = {
  as?: T;
  delay?: number;
  children: ReactNode;
};

type RevealProps<T extends ElementType> = RevealOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof RevealOwnProps<T>>;

export function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  className,
  children,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(delay);
  const classes = [styles.reveal, isVisible ? styles.visible : null, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
