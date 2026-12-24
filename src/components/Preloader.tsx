"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = ["P", "R", "E", "M", "O", "R", "A"];
const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = requestAnimationFrame(() => {
        setVisible(false);
        onComplete?.();
      });
      return () => cancelAnimationFrame(id);
    }

    let frameId: number;
    const start = performance.now();
    const duration = 1350;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 260);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="premora-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.95, ease: LUXURY_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0D] px-6"
          aria-label="Loading Premora"
        >
          <div className="flex flex-col items-center gap-8">
            <div className="overflow-hidden">
              <div className="flex items-center gap-[0.35em] font-serif text-3xl sm:text-5xl font-light tracking-[0.35em] text-[#F5F0EB]">
                {LETTERS.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.06 * idx,
                      ease: LUXURY_EASE,
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="w-48 sm:w-64 flex flex-col items-center gap-3">
              <div className="relative h-[1px] w-full bg-[#C6A87C]/20 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[#C6A87C] transition-transform duration-150 ease-out origin-left"
                  style={{
                    width: "100%",
                    transform: `scaleX(${progress / 100})`,
                  }}
                />
              </div>
              <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#A39B90] tabular-nums">
                Curating Excellence — {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
