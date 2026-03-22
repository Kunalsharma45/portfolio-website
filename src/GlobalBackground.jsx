import { useEffect } from "react";
import { motion } from "framer-motion";

export default function GlobalBackground() {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.zIndex = "0";
    canvas.style.pointerEvents = "none";

    document.body.appendChild(canvas);

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const ctx = canvas.getContext("2d");
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.8 + 0.6,
    }));

    let animationFrame;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(0, 212, 255, 0.32)";

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      canvas.remove();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <motion.div
        animate={{ x: [0, 140, 0], y: [0, 80, 0] }}
        transition={{ duration: 24, repeat: Infinity }}
        className="absolute -top-48 -right-48 w-[30rem] h-[30rem] bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -140, 0], y: [0, -70, 0] }}
        transition={{ duration: 28, repeat: Infinity }}
        className="absolute -bottom-52 -left-48 w-[30rem] h-[30rem] bg-gradient-to-tr from-neon-pink/20 to-neon-purple/20 rounded-full blur-3xl"
      />
    </div>
  );
}
