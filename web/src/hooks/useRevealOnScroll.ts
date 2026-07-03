"use client";

import { useEffect, useRef, useState } from "react";

const REVEAL_OPTIONS: IntersectionObserverInit = {
  threshold: 0.12,
  rootMargin: "0px 0px -7% 0px",
};

export function useRevealOnScroll<T extends HTMLElement>(delay = 0) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      timeoutId = setTimeout(() => setIsVisible(true), delay);
      observer.unobserve(entry.target);
    }, REVEAL_OPTIONS);

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [delay]);

  return { ref, isVisible } as const;
}
