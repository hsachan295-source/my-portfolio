 import Certificates from "./Components/Certificates";
import React from "react" 
import Hero from "./Components/Hero"
import About from "./Components/About"
import Skills from "./Components/Skills"
import Projects from "./Components/Projects"
import Contact from "./Components/Contact"

export default function App() {
  return (
    <div className="font-sans bg-gray-50 text-gray-900">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
        
      <Certificates />
    </div>
  )
}



