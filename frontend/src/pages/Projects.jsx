import React from "react";
import CardSwap, { Card } from "../components/CardSwap";

const Projects = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-20">
      {/* Left Section */}
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-600"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Projects
        </h1>
        <p className="text-gray-400 max-w-md mx-auto lg:mx-0 text-sm sm:text-base lg:text-lg">
          Exploring the intersection of Artificial Intelligence and Robotics —
          each project pushing the boundaries of innovation and automation.
        </p>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 flex justify-center items-center relative h-[400px] sm:h-[500px]">
        <CardSwap
          cardDistance={60}
          verticalDistance={70}
          delay={3000}
          pauseOnHover
        >
          {[
            {
              title: "AI Vision System",
              desc: "Real-time image recognition and object tracking.",
            },
            {
              title: "Autonomous Robots",
              desc: "Intelligent navigation with obstacle detection.",
            },
            {
              title: "Smart Automation",
              desc: "Adaptive AI systems for industrial workflows.",
            },
          ].map((card, i) => (
            <Card
              key={i}
              className="bg-[#111] p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-800"
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">
                {card.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-400">{card.desc}</p>
            </Card>
          ))}
        </CardSwap>
      </div>
    </div>
  );
};

export default Projects;
