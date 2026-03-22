import Navbar from "./Navbar";
import GlobalBackground from "./GlobalBackground";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";

const App = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      <GlobalBackground />
      <Navbar />
      <main className="relative z-10 w-full flex flex-col items-center pt-0">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <div className="pb-6">
        <Footer />
      </div>
    </div>
  );
};

export default App;
