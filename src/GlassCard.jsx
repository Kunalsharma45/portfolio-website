import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  delay = 0,
  hover = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={hover ? { y: -8, scale: 1.02 } : {}}
      className={`glass-card group ${className}`}
    >
      {children}
    </motion.div>
  );
}
