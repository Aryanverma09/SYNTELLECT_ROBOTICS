import React from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Logoloop from "./pages/Logoloop";
import Hero from "./pages/Hero"; // 👈 import the new Hero section

const App = () => {
  return (
    <div
      id="home"
      className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black text-white overflow-x-hidden scroll-smooth"
    >
      <Navbar />
      <Hero /> {/* 👈 Hero section separated */}
      
      <motion.section
        id="projects"
        className="px-4 sm:px-10 lg:px-20 py-24 bg-black"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <Projects />
      </motion.section>

      <motion.section
        id="about"
        className="px-4 sm:px-10 lg:px-20 py-24 bg-gradient-to-t from-black via-[#0b0b0b] to-black"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <About />
        <div className="mt-20">
          <Logoloop />
        </div>
      </motion.section>

      <section id="contact" className="px-4 sm:px-10 lg:px-20 py-24">
        <Contact />
      </section>
    </div>
  );
};

export default App;
