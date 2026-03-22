import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";

export default function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["C++", "Java", "JavaScript", "C", "PHP"],
      color: "from-neon-blue to-neon-purple",
    },
    {
      category: "Frameworks",
      skills: ["HTML & CSS", "Tailwind CSS", "Node.js", "React", "Express"],
      color: "from-neon-purple to-neon-pink",
    },
    {
      category: "Tools & Platforms",
      skills: ["MySQL", "MongoDB", "Postman", "Git", "GitHub"],
      color: "from-neon-pink to-neon-blue",
    },
    {
      category: "Core CS",
      skills: [
        "Data Structures & Algorithms",
        "OOPs",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
      ],
      color: "from-neon-blue to-neon-purple",
    },
    {
      category: "Soft Skills",
      skills: [
        "Creative Thinking",
        "Teamwork",
        "Adaptability",
        "Quick Learner",
      ],
      color: "from-neon-purple to-neon-pink",
    },
  ];

  const certificates = [
    "Java - IamNeo (May 2025)",
    "Cloud Computing - NPTEL (Apr 2025)",
    "Fundamentals of Network Communication - University of Colorado (Oct 2024)",
    "Web Designing - FreeCodeCamp (Oct 2023)",
  ];

  return (
    <section id="skills" className="relative w-full py-20 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto">
        <SectionTitle
          title="Skills & Expertise"
          subtitle="Technologies, core CS knowledge, and certifications"
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((cat, index) => (
            <TiltCard
              key={index}
              delay={index * 0.08}
              className="p-8"
              borderClass="border-purple-300/70"
              glowColor="rgba(196, 181, 253, 0.28)"
            >
              <h3 className="text-2xl font-bold mb-6 text-gradient">
                {cat.category}
              </h3>

              <div className="space-y-4">
                {cat.skills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${cat.color}`}
                    />
                    <span className="text-slate-300">{skill}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className={`mt-6 h-1 rounded-full bg-gradient-to-r ${cat.color}`}
                style={{ transformOrigin: "left" }}
              />
            </TiltCard>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16"
        >
          <TiltCard
            className="p-8"
            borderClass="border-purple-300/70"
            glowColor="rgba(196, 181, 253, 0.28)"
          >
            <h4 className="text-xl font-bold mb-6 text-neon-blue">
              Certifications
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              {certificates.map((cert, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="text-neon-blue mt-1">✓</span>
                  <p className="text-slate-300">{cert}</p>
                </div>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
