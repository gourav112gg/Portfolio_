"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";
import { DEFAULT_PRELOADER_GREETINGS } from "@/lib/cms-types";

export default function Preloader() {
  const { content } = useContent();
  const greetings = useMemo(() => {
    const list = (content.preloaderGreetings ?? []).filter(
      (g) => typeof g === "string" && g.trim().length > 0
    );
    return list.length > 0 ? list : DEFAULT_PRELOADER_GREETINGS;
  }, [content.preloaderGreetings]);

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const stepMs = greetings.length === 1 ? 950 : 520;
    let current = 0;

    const timer = setInterval(() => {
      current += 1;
      if (current < greetings.length) {
        setIndex(current);
      } else {
        clearInterval(timer);
        setTimeout(() => setVisible(false), 380);
      }
    }, stepMs);

    return () => clearInterval(timer);
  }, [greetings]);

  const currentGreeting = greetings[Math.min(index, greetings.length - 1)];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-white dark:bg-black overflow-hidden select-none"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentGreeting}-${index}`}
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.03, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center px-6 text-center"
            >
              <span className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {currentGreeting}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Subtle progress dots */}
          <div
            className="absolute bottom-12 flex items-center gap-2"
            aria-hidden="true"
          >
            {greetings.map((_, dotIdx) => (
              <span
                key={dotIdx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  dotIdx === index
                    ? "w-5 bg-zinc-950 dark:bg-white"
                    : "w-1.5 bg-black/15 dark:bg-white/20"
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
