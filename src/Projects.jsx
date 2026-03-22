import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import TiltCard from "./TiltCard";
import SectionTitle from "./SectionTitle";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Blood Donation Platform",
      description:
        "Built a MERN platform connecting donors, hospitals, and blood banks with secure role-based dashboards, geolocation matching, and real-time inventory workflows.",
      tech: ["HTML", "TailwindCSS", "React", "Express", "Node.js", "MongoDB"],
      image: "/blood.png",
      featured: true,
      github: "https://github.com/Kunalsharma45",
      live: "https://blood-donation-kplu.vercel.app",
    },
    {
      id: 2,
      title: "Crowd Funding Platform",
      description:
        "Developed a full-stack crowdfunding platform with secure authentication, campaign management, responsive UI, and persistent fund tracking using MySQL.",
      tech: ["HTML", "JavaScript", "TailwindCSS", "MySQL", "PHP"],
      image: "/fund.png",
      featured: true,
      github: "https://github.com/Kunalsharma45",
      live: "#",
    },
    {
      id: 3,
      title: "Secure File Access System",
      description:
        "Created a secure file management system with role-based access control, encrypted file transfer, authentication, and reliable multi-user sharing.",
      tech: ["HTML", "JavaScript", "TailwindCSS", "MySQL", "PHP"],
      image: "🔐",
      featured: false,
      github: "https://github.com/Kunalsharma45",
      live: "#",
    },
    {
      id: 4,
      title: "Competitive Programming Journey",
      description:
        "Completed summer training in competitive programming at LPU and solved 300+ problems, improving speed, accuracy, and algorithmic thinking.",
      tech: ["DSA", "C++", "Java", "Problem Solving"],
      image: "🚀",
      featured: false,
      github: "https://github.com/Kunalsharma45",
      live: "#",
    },
  ];

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-6xl mx-auto">
        <SectionTitle
          title="Featured Projects"
          subtitle="Projects and training highlights from my CV"
        />

        {/* Featured Projects - Large Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <TiltCard className="h-full p-0">
                {/* Project Image/Icon */}
                <div className="relative h-48 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center overflow-hidden">
                  {typeof project.image === "string" && project.image.startsWith("/") ? (
                    <motion.img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover"
                      whileHover={{ scale: 1.04 }}
                    />
                  ) : (
                    <motion.div className="text-8xl" whileHover={{ scale: 1.1 }}>
                      {project.image}
                    </motion.div>
                  )}
      
                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1 }}
                      className="p-3 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-neon-blue/20 transition-colors"
                    >
                      <FaGithub size={24} className="text-neon-blue" />
                    </motion.a>
                    <motion.a
                      href={project.live}
                      whileHover={{ scale: 1.1 }}
                      className="p-3 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-neon-blue/20 transition-colors"
                    >
                      <FaExternalLinkAlt size={24} className="text-neon-blue" />
                    </motion.a>
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-4">{project.description}</p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        viewport={{ once: true }}
                        className="px-3 py-1 text-sm rounded-full bg-neon-blue/10 text-neon-blue border border-neon-blue/30"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Other Projects - Grid */}
        <h3 className="text-2xl font-bold mb-8 text-slate-200">
          More Projects
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {otherProjects.map((project, index) => (
            <TiltCard key={project.id} delay={index * 0.05} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl">{project.image}</div>
                <div className="flex gap-2">
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.1 }}
                    className="text-slate-400 hover:text-neon-blue transition-colors"
                  >
                    <FaGithub size={20} />
                  </motion.a>
                  <motion.a
                    href={project.live}
                    whileHover={{ scale: 1.1 }}
                    className="text-slate-400 hover:text-neon-blue transition-colors"
                  >
                    <FaExternalLinkAlt size={20} />
                  </motion.a>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs rounded-full bg-sky-300/10 border border-sky-300/20 text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
