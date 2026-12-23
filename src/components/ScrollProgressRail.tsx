"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[95] h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#C6A87C]/70 via-[#C6A87C] to-[#E5E4E2]"
      />
    </div>
  );
}
