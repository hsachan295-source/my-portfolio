 
import React from "react"

export default function Skills() {
  const skills = [
    "HTML", 
    "CSS", 
    "JavaScript", 
    "React", 
    "Node.js", 
    "Express.js", 
    "MongoDB",
    "C++",
    "Git & GitHub",
    "Tailwind CSS"
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50 text-gray-900 px-6 md:px-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-indigo-600 mb-10">Skills</h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition"
            >
              <p className="font-semibold text-lg">{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
