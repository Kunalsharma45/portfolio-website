import { motion } from "framer-motion";

export default function TiltCard({
  children,
  className = "",
  delay = 0,
  borderClass = "border-sky-300/60",
  shadowClass = "",
  glowColor = "rgba(56, 189, 248, 0.24)",
}) {
  const handleTiltMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 4.5;
    const rotateX = -((y - centerY) / centerY) * 4.5;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(3px)`;
  };

  const resetTilt = (e) => {
    e.currentTarget.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, amount: 0.3 }}
      onMouseMove={handleTiltMove}
      onMouseLeave={resetTilt}
      className={`relative group overflow-hidden rounded-2xl border-[2.5px] ${borderClass} ${shadowClass} bg-transparent transition-transform duration-500 ease-out will-change-transform ${className}`}
      style={{
        transformStyle: "preserve-3d",
        transform:
          "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            `radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), ${glowColor}, transparent 60%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
