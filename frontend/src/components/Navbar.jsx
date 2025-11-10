import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800 shadow-md"
    >
      <div className="flex justify-between items-center px-6 sm:px-10 py-4">
        {/* ✅ Logo Section */}
        <img
          src="/logo_main.webp" // ✅ Make sure logo is in `public` folder
          alt="Syntellect Robotics Logo"
          className="w-40 sm:w-48 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => scrollTo("home")}
        />

        {/* ✅ Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-white">
          {["projects", "about", "contact"].map((s) => (
            <span
              key={s}
              onClick={() => scrollTo(s)}
              className="cursor-pointer px-4 py-2 rounded-lg hover:bg-white hover:text-black transition-all duration-300"
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </span>
          ))}
        </div>

        {/* ✅ Mobile Toggle Button */}
        <button
          className="md:hidden p-2 rounded-md border border-gray-700 hover:bg-gray-800 text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ✅ Mobile Menu */}
      {open && (
        <div className="flex flex-col items-center md:hidden bg-black border-t border-gray-800 py-4 space-y-3 text-white">
          {["projects", "about", "contact"].map((s) => (
            <span
              key={s}
              onClick={() => scrollTo(s)}
              className="cursor-pointer text-lg hover:text-gray-300 transition-all"
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </span>
          ))}
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
