 import React from "react"

export default function About() {
  return (
    <section id="about" className="py-20 bg-white text-gray-900 px-6 md:px-20">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-indigo-600 mb-10 text-center">
          About Me
        </h2>

        {/* Career Objective */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">🎯 Career Objective</h3>
          <p className="text-lg leading-relaxed text-gray-700">
            Seeking a role where I can contribute fresh ideas, collaborate with
            experienced professionals, and be mentored to build a successful
            long-term career.
          </p>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-2xl font-semibold mb-4">🎓 Education</h3>
          <ul className="space-y-4">
            <li className="p-4 border rounded-lg shadow-sm hover:shadow-md transition">
              <p className="font-bold">B.Tech in Computer Science</p>
              <p className="text-gray-600">
                Galgotia College of Engineering & Technology | CGPA: 8.0 (till 6th Sem) | Jan 2026
              </p>
            </li>
            <li className="p-4 border rounded-lg shadow-sm hover:shadow-md transition">
              <p className="font-bold">12th Class (CBSE Board)</p>
              <p className="text-gray-600">
                DPVN Kanpur UP | 77% | Jan 2021
              </p>
            </li>
            <li className="p-4 border rounded-lg shadow-sm hover:shadow-md transition">
              <p className="font-bold">10th Class (CBSE Board)</p>
              <p className="text-gray-600">
                DPVN Kanpur UP | 79.2% | Jan 2019
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

