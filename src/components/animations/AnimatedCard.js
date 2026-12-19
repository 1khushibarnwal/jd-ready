"use client";

import { motion } from "motion/react";

export default function AnimatedCard({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      whileHover={{
        y: -4,
      }}
      whileTap={{
        scale: 0.99,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 24,
      }}
    >
      {children}
    </motion.div>
  );
}
