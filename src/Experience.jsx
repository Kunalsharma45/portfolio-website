import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  const experiences = [
    {
      role: "Senior Frontend Developer",
      company: "Tech Company",
      duration: "2023 - Present",
      description:
        "Led frontend development for multiple projects, mentored junior developers, and improved performance by 40%.",
      achievements: [
        "Led React migrations",
        "Mentored 3 developers",
        "40% perf improvement",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "Digital Agency",
      duration: "2021 - 2023",
      description:
        "Developed and deployed full-stack applications using React and Node.js, managed databases, and implemented APIs.",
      achievements: [
        "Built 10+ projects",
        "Implemented CI/CD",
        "Database optimization",
      ],
    },
    {
      role: "Junior Developer",
      company: "Startup",
      duration: "2020 - 2021",
      description:
        "Started my career building web applications, learning best practices, and collaborating with experienced developers.",
      achievements: [
        "First live projects",
        "Learned React",
        "Git & collaboration",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-4xl mx-auto">
        <SectionTitle
          title="Experience"
          subtitle="My professional journey and achievements"
        />

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-neon-blue via-neon-purple to-neon-pink md:transform md:-translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                className={`relative pl-24 md:pl-0 ${index % 2 === 0 ? "md:ml-0 md:pr-1/2 md:text-right" : "md:ml-1/2 md:pl-12"}`}
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                  className="absolute left-0 md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center z-10"
                >
                  <div className="w-3 h-3 rounded-full bg-slate-900" />
                </motion.div>

                {/* Content Card */}
                <GlassCard className="p-6" hover={false}>
                  <div className="md:flex md:justify-between md:items-start gap-4">
                    <div
                      className={
                        index % 2 === 0
                          ? "md:text-right md:flex-1"
                          : "md:flex-1"
                      }
                    >
                      <h3 className="text-2xl font-bold text-gradient mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-neon-blue text-lg font-semibold mb-2">
                        {exp.company}
                      </p>
                      <p className="text-slate-400 text-sm mb-4">
                        {exp.duration}
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-300 mb-4">{exp.description}</p>

                  {/* Achievements */}
                  <div className="flex flex-wrap gap-2">
                    {exp.achievements.map((achievement, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 text-neon-blue border border-neon-blue/30"
                      >
                        ✓ {achievement}
                      </motion.span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
