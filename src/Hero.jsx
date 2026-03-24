import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import heroImage from "./assets/profile.jpeg";

const TITLES = ["Full Stack Developer", "MERN Stack Developer"];

export default function Hero() {
  const cvPath = "/cv.pdf";
  const [typedTitle, setTypedTitle] = useState("");
  const [isCvOpen, setIsCvOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const tick = () => {
      const currentTitle = TITLES[titleIndex];
      const nextValue = isDeleting
        ? currentTitle.slice(0, charIndex - 1)
        : currentTitle.slice(0, charIndex + 1);

      setTypedTitle(nextValue);
      charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

      if (!isDeleting && charIndex > currentTitle.length) {
        isDeleting = true;
        timeoutId = setTimeout(tick, 1200);
        return;
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % TITLES.length;
      }

      timeoutId = setTimeout(tick, isDeleting ? 45 : 85);
    };

    timeoutId = setTimeout(tick, 250);

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    // Animated background particles
    const canvas = document.createElement("canvas");
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.zIndex = "0";

    if (containerRef.current) {
      containerRef.current.appendChild(canvas);

      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight / 1.2;
      };

      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      const ctx = canvas.getContext("2d");
      const particles = Array.from({ length: 50 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      }));

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(0, 212, 255, 0.3)";

        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        });

        requestAnimationFrame(animate);
      };

      animate();

      return () => window.removeEventListener("resize", resizeCanvas);
    }
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden pt-28 pb-14"
    >
      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1 lg:pr-4"
          >
            <p className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-neon-blue/35 bg-neon-blue/10 text-neon-blue text-lg sm:text-xl font-semibold tracking-wide shadow-glow-blue">
              <span className="h-2.5 w-2.5 rounded-full bg-neon-blue animate-pulse" />
              Hii, I&apos;m Kunal Sharma
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-5">
              <span className="text-gradient animated-gradient">
                {typedTitle}
              </span>
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="text-gradient ml-0.5"
              >
                |
              </motion.span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 mb-9 leading-relaxed">
              I&apos;m a Full Stack Developer specializing in the MERN stack,
              building secure and scalable web applications. I&apos;ve developed
              real-world platforms with role-based access, REST APIs, and
              efficient system design to solve problems at scale.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <Button
                onClick={() => setIsCvOpen(true)}
                className="w-full sm:w-auto"
                variant="primary"
              >
                View My CV
              </Button>
              <Button
                onClick={scrollToContact}
                className="w-full sm:w-auto"
                variant="secondary"
              >
                Get In Touch
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-3 rounded-full bg-gradient-to-r from-neon-blue/40 via-neon-purple/40 to-neon-pink/40 blur-xl"
              />
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-2 bg-white/10 border border-white/20 backdrop-blur-xl shadow-2xl overflow-hidden">
                <img
                  src={heroImage}
                  alt="Kunal profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-12 text-neon-blue/50 text-center hidden lg:block"
        >
          <p className="text-sm mb-2">Scroll to explore</p>
          <svg
            className="w-6 h-6 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>

      {isCvOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-5xl h-[85vh] rounded-2xl border border-white/20 bg-slate-950/95 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <h3 className="text-lg font-semibold text-white">
                Kunal Sharma - CV Preview
              </h3>
              <button
                type="button"
                onClick={() => setIsCvOpen(false)}
                className="px-3 py-1.5 rounded-lg text-slate-200 hover:bg-white/10 transition-colors"
              >
                Close
              </button>
            </div>

            <div className="h-[calc(100%-64px)] flex flex-col">
              <iframe
                src={cvPath}
                title="Kunal Sharma CV"
                className="w-full flex-1 bg-white"
              />
              <div className="p-4 border-t border-white/10 bg-slate-950 flex justify-end">
                <a
                  href={cvPath}
                  download="Kunal-Sharma-CV.pdf"
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold hover:shadow-glow-blue transition-all"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
