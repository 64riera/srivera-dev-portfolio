"use client";

import { useEffect, useState } from "react";

export function useTypingEffect(text: string, speedMs = 40): string {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    setDisplayed("");

    const intervalId = setInterval(() => {
      setDisplayed(text.slice(0, i));
      i += 1;
      if (i > text.length) {
        clearInterval(intervalId);
      }
    }, speedMs);

    return () => clearInterval(intervalId);
  }, [text, speedMs]);

  return displayed;
}
