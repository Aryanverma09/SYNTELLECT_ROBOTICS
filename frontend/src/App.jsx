import React from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Logoloop from "./pages/Logoloop";

const App = () => {
  return (
    <div
      id="home"
      className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black text-white overflow-x-hidden scroll-smooth"
    >
      <Navbar />

      {/* ---- Hero Section ---- */}
      <motion.section
        className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 sm:px-10 lg:px-20 py-20 md:py-0"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        {/* Left Section */}
        <div className="w-full md:w-1/2 flex items-center justify-center text-center md:text-left">
          <div className="max-w-lg space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-snug text-white">
              Where Artificial{" "}
              <span
                className="block text-5xl sm:text-6xl lg:text-7xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Intelligence
              </span>
              meets real-world robotics.
            </h1>
            <p className="text-gray-400 text-sm sm:text-base lg:text-lg">
              At{" "}
              <span className="font-semibold text-white">
                Syntellect Robotics
              </span>
              , we fuse advanced AI with next-gen robotics — building smart
              systems that learn, adapt, and transform industries.
            </p>
            <button className="mt-4 px-6 py-3 bg-white text-black rounded-xl font-medium hover:bg-gray-200 shadow-md hover:shadow-lg transition-all duration-300">
              Explore More
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 bg-[#111] rounded-3xl shadow-inner flex items-center justify-center mt-10 md:mt-0 py-10 md:py-0">
          <motion.h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            Robotics. Reinvented.
          </motion.h1>
        </div>
      </motion.section>

      {/* ---- Projects Section ---- */}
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

      {/* ---- About Section ---- */}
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

      {/* ---- Contact Section ---- */}
      <section id="contact" className="px-4 sm:px-10 lg:px-20 py-24">
        <Contact />
      </section>
    </div>
  );
};

export default App;
