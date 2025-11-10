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
          AIKYAM - Oneness Engineered
        </h1>
        <p className="text-gray-400 leading-relaxed text-sm sm:text-base mb-4">
          AIKYAM is more than a brand - it's a philosophy. Derived from the Sanskrit word for oneness, it embodies our belief that true progress lies in harmony between humans, machines, and intelligence.
        </p>
        <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
          We build the connective tissue of autonomy - linking perception, planning, control, and safety into one coherent system that moves seamlessly from simulation to the real world. From digital twins to deployed fleets, AIKYAM empowers enterprises, startups, and institutes to accelerate robotics innovation without reinventing the stack.
        </p>
      </motion.div>
    </div>
  );
};

export default About;
