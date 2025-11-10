import React, { useState } from "react";
import axios from "axios";
import Loader from "../components/Loader.jsx"; // loading animation
import { Mail, Phone, MapPin } from "lucide-react"; // professional icons

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [loading, setLoading] = useState(false); // ✅ loader state

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { firstName, lastName, email } = formData;
    if (!firstName || !lastName || !email) {
      alert("⚠️ Please fill in all fields before submitting!");
      return;
    }

    setLoading(true); // ✅ start loader

    try {
      const res = await axios.post("http://localhost:5000/contact", formData);
      console.log(res.data);
      alert("✅ Form submitted successfully!");
      setFormData({ firstName: "", lastName: "", email: "" });
    } catch (error) {
      console.error(error);
      alert("❌ Error submitting form. Please try again!");
    } finally {
      setLoading(false); // ✅ stop loader
    }
  };

  return (
    <div className="w-full min-h-screen bg-black text-white flex flex-col lg:flex-row justify-center items-center px-8 py-16 gap-10">
      {/* Left Section - Contact Info */}
      <div className="flex-1 max-w-lg space-y-6">
        <h2 className="text-5xl font-bold mb-4">Let's Engineer <br /> Oneness - Connect with AIKYAM</h2>
        <p className="text-gray-400 leading-relaxed">
          Thank you for your interest in AIKYAM and our vision of building intelligent, human-aware automation for safer and smarter industries. We're dedicated to developing innovative robotics and AI solutions that empower collaboration between humans and machines.
        </p>

        <div className="space-y-4 mt-8">
          <div className="flex items-center gap-3">
            <Mail className="text-gray-400 w-6 h-6" />
            <p className="text-lg">marketing@syntellectrobotics.com</p>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-gray-400 w-6 h-6" />
            <p className="text-lg">+91 7488629995</p>
          </div>
          {/* <div className="flex items-center gap-3">
            <MapPin className="text-gray-400 w-6 h-6" />
            <p className="text-lg">Lucknow, Uttar Pradesh, India</p>
          </div> */}
        </div>
      </div>

      {/* Right Section - Contact Form */}
      <div className="flex-1 bg-[#111] w-full max-w-lg p-8 rounded-2xl shadow-lg border border-gray-800">
        <h1 className="text-3xl font-bold text-center mb-6">Contact Form</h1>

        <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
          {/* First Name */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-300">First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter your first name"
              className="p-3 rounded-md bg-transparent border border-gray-700 focus:border-white outline-none"
            />
          </div>

          {/* Last Name */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-300">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter your last name"
              className="p-3 rounded-md bg-transparent border border-gray-700 focus:border-white outline-none"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="p-3 rounded-md bg-transparent border border-gray-700 focus:border-white outline-none"
            />
          </div>

          {/* Submit Button with Loader */}
          <button
            type="submit"
            className="mt-4 bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-200 transition-all duration-300 flex justify-center items-center"
          >
            {loading ? <Loader /> : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
