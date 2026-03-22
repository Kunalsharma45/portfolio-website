import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["home", "about", "skills", "projects", "contact"];
      const offset = 140;
      let current = "home";
      for (const id of sections) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= window.scrollY + offset) {
          current = id;
        }
      }
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

  const scrollToSection = (section) => {
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(section.toLowerCase());
      setIsOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full top-0 z-50 transition-all duration-300 flex justify-center ${
        isScrolled
          ? "bg-white/5 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 w-full">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-gradient cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            KS
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.button
                key={item}
                type="button"
                onClick={() => scrollToSection(item)}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  activeSection === item.toLowerCase()
                    ? "text-neon-blue"
                    : "text-slate-300 hover:text-neon-blue"
                }`}
                whileHover={{ scale: 1.05 }}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple"
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Social Links */}
          <div className="hidden md:flex items-center gap-4">
            <motion.a
              href="https://github.com/Kunalsharma45"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, color: "#00d4ff" }}
              className="text-slate-300 hover:text-neon-blue transition-colors"
            >
              <FaGithub size={20} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/kunal-sharma-k83/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, color: "#00d4ff" }}
              className="text-slate-300 hover:text-neon-blue transition-colors"
            >
              <FaLinkedin size={20} />
            </motion.a>
            <motion.a
              href="https://x.com/home"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, color: "#00d4ff" }}
              className="text-slate-300 hover:text-neon-blue transition-colors"
            >
              <FaTwitter size={20} />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-neon-blue"
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4"
          >
            <div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-slate-900/70 backdrop-blur-xl p-3">
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  type="button"
                  onClick={() => scrollToSection(item)}
                  className={`text-left rounded-lg px-3 py-2 transition-colors ${
                    activeSection === item.toLowerCase()
                      ? "text-neon-blue bg-white/10"
                      : "text-slate-300 hover:text-neon-blue hover:bg-white/5"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
