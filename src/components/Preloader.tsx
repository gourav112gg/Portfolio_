"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 950);
    return () => clearTimeout(timer);
  }, []);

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
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <span className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-950 dark:text-white">
              नमस्ते
            </span>
          </motion.div>

          {/* Bottom 6x6px dot indicator */}
          <span
            className="absolute bottom-12 w-1.5 h-1.5 rounded-full bg-black/15 dark:bg-white/15"
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
