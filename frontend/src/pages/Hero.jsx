import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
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
      <div className="w-full md:w-1/2 rounded-3xl shadow-inner flex items-center justify-center mt-10 md:mt-0 py-10 md:py-0">
        <motion.img
          src="/vecteezy_ai-robot-typing-on-ipad-isolated-on-transparent-background_51135280.png"
          alt="AI Robot"
          className="max-w-[80%] md:max-w-[70%] rounded-xl select-none"
          initial={{ opacity: 1, y: 0 }}
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
      </div>
    </motion.section>
  );
};

export default Hero;
