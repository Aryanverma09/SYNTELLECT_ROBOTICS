import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div
      id="about"
      className="flex items-center justify-center min-h-[70vh] text-center"
    >
      <motion.div
        className="bg-[#111] border border-gray-800 w-full max-w-3xl rounded-3xl p-8 sm:p-12 shadow-lg hover:shadow-2xl transition-all duration-500"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h1
          className="text-3xl sm:text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          About Us
        </h1>
        <p className="text-gray-400 leading-relaxed text-sm sm:text-base mb-4">
          At Syntellect Robotics, we integrate Artificial Intelligence with
          cutting-edge robotics to create intelligent systems that enhance
          human potential.
        </p>
        <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
          Founded by passionate engineers and AI specialists, we’re redefining
          what’s possible in automation and robotics innovation.
        </p>
      </motion.div>
    </div>
  );
};

export default About;
