"use client";

import { useEffect, useRef, useState } from "react";

const TICK_MS = 34;

export function useAnimatedCounter<T extends HTMLElement>(target: number, threshold = 0.6) {
  const ref = useRef<T | null>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const step = Math.max(1, Math.ceil(target / TICK_MS));
        let current = 0;

        intervalId = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            if (intervalId) clearInterval(intervalId);
          }
          setCount(current);
        }, TICK_MS);

        observer.unobserve(entry.target);
      },
      { threshold },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (intervalId) clearInterval(intervalId);
    };
  }, [target, threshold]);

  return { ref, count } as const;
}
