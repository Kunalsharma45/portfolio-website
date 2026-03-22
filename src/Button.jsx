import { motion } from "framer-motion";

export default function Button({
  children,
  className = "",
  onClick,
  type = "button",
  variant = "primary",
  ...props
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:shadow-glow-blue border border-neon-blue/40",
    secondary:
      "border border-neon-blue/60 text-neon-blue hover:border-neon-blue hover:shadow-glow-blue bg-white/5",
    ghost: "text-neon-blue hover:text-neon-purple",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      type={type}
      className={`
        min-w-[150px] px-7 py-3 rounded-lg font-semibold transition-all duration-300
        backdrop-blur-sm relative overflow-hidden
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
