"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";
import { DEFAULT_PRELOADER_GREETINGS } from "@/lib/cms-types";

function splitPreloaderUnits(text: string): string[] {
  // For Gurmukhi (Punjabi), animate by whole word so virama conjuncts like "ਸ੍ਰੀ"
  // and top shirorekha bars stay shaped properly by the font engine.
  if (/[\u0A00-\u0A7F]/.test(text)) {
    return text.split(/(\s+)/).filter((part) => part.length > 0);
  }
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

export default function Preloader() {
  const { content } = useContent();
  const [visible, setVisible] = useState(true);

  const greeting =
    content.activePreloaderGreeting?.trim() ||
    content.preloaderGreetings?.[0] ||
    DEFAULT_PRELOADER_GREETINGS[0];

  const isGurmukhi = /[\u0A00-\u0A7F]/.test(greeting);
  const chars = useMemo(() => splitPreloaderUnits(greeting), [greeting]);
  const perCharDelay = isGurmukhi
    ? 0.22
    : Math.min(0.11, 0.85 / Math.max(chars.length, 1));
  const totalWriteMs = Math.round((0.15 + chars.length * perCharDelay + 0.45) * 1000);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, Math.max(1500, totalWriteMs + 400));
    return () => clearTimeout(timer);
  }, [totalWriteMs]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: "-100%",
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-white dark:bg-black overflow-hidden select-none px-6"
        >
          <div className="flex items-center justify-center flex-wrap text-center">
            {chars.map((char, idx) => (
              <motion.span
                key={`${greeting}-${idx}`}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.38,
                  delay: 0.12 + idx * perCharDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight text-zinc-950 dark:text-white whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Bottom 6x6px dot indicator */}
          <span
            className="absolute bottom-12 w-1.5 h-1.5 rounded-full bg-black/15 dark:bg-white/20"
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
