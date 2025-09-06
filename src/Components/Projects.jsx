 import React from "react"

export default function Projects() {
  const projects = [
    {
      title: "Cricket Game 🎮",
      description: "A simple Bat-Ball-Stump game built using HTML, CSS, and JavaScript.",
      github: "https://github.com/your-username/cricket-game"
    },
    {
      title: "Portfolio Website 🌐",
      description: "Personal portfolio website built with React, Vite, and TailwindCSS.",
      github: "https://github.com/your-username/portfolio"
    },
    {
      title: "MERN Blog ✍️",
      description: "A full-stack blog application using MongoDB, Express, React, and Node.js.",
      github: "https://github.com/your-username/mern-blog"
    }
  ]

  return (
    <section id="projects" className="py-20 bg-white text-gray-900 px-6 md:px-20">
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-indigo-600 mb-10">Projects</h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 border rounded-lg shadow-sm hover:shadow-md transition text-left bg-gray-50"
            >
              <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-700 mb-4">{project.description}</p>
              <a
                href={project.github}
                target="_blank"
                className="inline-block px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
              >
                🔗 View on GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

