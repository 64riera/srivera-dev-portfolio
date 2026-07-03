"use client";

import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

interface AnimatedCounterProps {
  target: number;
  className?: string;
}

export function AnimatedCounter({ target, className }: AnimatedCounterProps) {
  const { ref, count } = useAnimatedCounter<HTMLSpanElement>(target);

  return (
    <span ref={ref} className={className}>
      {count}
    </span>
  );
}
