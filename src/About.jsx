import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

export default function About() {
  const highlights = [
    {
      icon: "🎓",
      title: "B.Tech CSE Student",
      desc: "Lovely Professional University | CGPA: 7.99",
    },
    {
      icon: "🏆",
      title: "300+ Coding Problems",
      desc: "Solved on LeetCode, GFG, and HackerRank",
    },
    {
      icon: "⚡",
      title: "Competitive Programming",
      desc: "Summer training at LPU (Jun 2025 - Jul 2025)",
    },
  ];

  const handleTiltMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 5;
    const rotateX = -((y - centerY) / centerY) * 5;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(4px)`;
  };

  const resetTilt = (e) => {
    e.currentTarget.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  const cardClassName =
    "relative group overflow-hidden rounded-2xl border-2 border-sky-300/55 bg-transparent p-6 transition-transform duration-500 ease-out will-change-transform";

  const cardStyle = {
    transformStyle: "preserve-3d",
    transform:
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
  };

  return (
    <section id="about" className="relative w-full py-20 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto">
        <SectionTitle
          title="About Me"
          subtitle="My education, achievements, and passion for software development"
        />

        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true, amount: 0.3 }}
            onMouseMove={handleTiltMove}
            onMouseLeave={resetTilt}
            className={`${cardClassName} h-full flex flex-col justify-between`}
            style={cardStyle}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.28), transparent 60%)",
              }}
            />
            <p className="text-lg text-slate-300 leading-relaxed">
              I&apos;m a Computer Science Student with a strong passion
              for building scalable and impactful software solutions. I
              specialize in full stack development using the MERN stack and
              have hands-on experience developing real-world applications such
              as a blood donation platform with role-based access and
              geolocation features, and a crowdfunding platform with secure
              data handling.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Alongside development, I actively practice Data Structures and
              Algorithms, solving 300+ problems to strengthen my
              problem-solving skills and optimize code performance. I have a
              solid foundation in core computer science subjects including
              DBMS, Operating Systems, and Computer Networks.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              I&apos;m a quick learner who enjoys tackling challenging
              problems, writing clean and efficient code, and continuously
              improving through real-world projects and collaboration.
            </p>
            <div className="flex flex-wrap gap-8 pt-6">
              <div>
                <p className="text-3xl font-bold text-gradient">5+</p>
                <p className="text-slate-400">Major Projects</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient">300+</p>
                <p className="text-slate-400">Problems Solved</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-6 h-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                onMouseMove={handleTiltMove}
                onMouseLeave={resetTilt}
                className={cardClassName}
                style={cardStyle}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.28), transparent 60%)",
                  }}
                />
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
