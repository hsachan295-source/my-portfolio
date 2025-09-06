 import React from "react"
import { motion } from "framer-motion"  // ✅ animation library (install if not already)

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center 
                        bg-gradient-to-br from-indigo-50 via-white to-indigo-100 
                        text-center px-4">
      
      {/* Animated Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-extrabold text-indigo-700 mb-4"
      >
        Hi, I'm <span className="text-purple-600">Harsh Sachan 👋</span>
      </motion.h1>

      {/* Animated Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-xl md:text-2xl text-gray-700 mb-8"
      >
        Software Developer | MERN Stack Enthusiast
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="flex gap-4 flex-wrap justify-center"
      >
        {/* Resume Download */}
        <a
          href="/Harsh_Sachan_Resume.pdf"
          download
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow 
                     hover:bg-indigo-700 transition transform hover:scale-105"
        >
          📄 Download CV
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/harsh-sachan"   // ✅ apna GitHub username daalna
          target="_blank"
          className="px-6 py-3 bg-gray-800 text-white rounded-lg shadow 
                     hover:bg-gray-900 transition transform hover:scale-105"
        >
          💻 GitHub
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/harsh-sachan-b3b24a2a2"
          target="_blank"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow 
                     hover:bg-blue-700 transition transform hover:scale-105"
        >
          🔗 LinkedIn
        </a>
      </motion.div>
    </section>
  )
}

