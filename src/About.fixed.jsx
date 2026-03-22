import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import SectionTitle from "./SectionTitle";

export default function About() {
  const highlights = [
    {
      icon: "💡",
      title: "Problem Solver",
      desc: "Love breaking down complex problems",
    },
    {
      icon: "🚀",
      title: "Fast Learner",
      desc: "Always exploring new technologies",
    },
    {
      icon: "🎨",
      title: "Creative Coder",
      desc: "Building beautiful and functional UIs",
    },
  ];

  return (
    <section id="about" className="relative w-full py-20 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto">
        <SectionTitle
          title="About Me"
          subtitle="Learn more about my journey and what drives me"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center w-full">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6 w-full"
          >
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm a passionate Full Stack Developer with a keen eye for design
              and user experience. With expertise in React, Node.js, and modern
              web technologies, I create seamless digital experiences that solve
              real-world problems.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              My journey in tech started with a curiosity about how things work
              on the web. Today, I combine technical expertise with creative
              thinking to build applications that are not just functional but
              also delightful to use.
            </p>

            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-gradient">5+</p>
                <p className="text-slate-400">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient">3+</p>
                <p className="text-slate-400">Years Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            className="grid grid-cols-1 gap-6 w-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {highlights.map((item, index) => (
              <GlassCard key={index} delay={index * 0.1} className="p-6">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-400">{item.desc}</p>
              </GlassCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
