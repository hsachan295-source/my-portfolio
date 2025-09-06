import React from "react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50 text-gray-900 px-6 md:px-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-indigo-600 mb-10">Contact Me</h2>

        {/* Short Info */}
        <p className="text-lg mb-8">
          Feel free to reach out to me for opportunities, collaborations, or just to say hi! 👋
        </p>

        {/* Contact Form */}
        <form className="grid gap-6 text-left bg-white p-8 rounded-lg shadow-md">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-10">
          <a
            href=" http://github.com/hsachan295-source"
            target="_blank"
            className="text-gray-800 hover:text-indigo-600 text-xl"
          >
            💻 GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/harsh-sachan-b3b24a2a2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            className="text-gray-800 hover:text-indigo-600 text-xl"
          >
            🔗 LinkedIn
          </a>
          <a
            href="mailto:hsachan295@gmail.com?subject=Contact%20from%20Portfolio&body=Hi%20Harsh,"
            className="text-gray-800 hover:text-indigo-600 text-xl"
          >
            📧 Email
          </a>
        </div>
      </div>
    </section>
  )
}
