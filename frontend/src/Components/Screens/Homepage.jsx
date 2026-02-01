import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaJs,
  FaPython,
  FaHtml5,
  FaMicrophone,
  FaImage,
  FaJava,
  FaArrowRight
} from 'react-icons/fa';
import { SiDart } from 'react-icons/si';

// Feature Card Component
const FeatureCard = ({ title, description, icon: Icon, to, color }) => (
  <NavLink to={to} className="group">
    <div className="glass-panel p-6 h-full transition-transform duration-300 hover:-translate-y-2 hover:bg-white/10 relative overflow-hidden">
      <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
        <Icon size={100} />
      </div>
      <div className="relative z-10">
        <div className={`p-3 rounded-xl inline-block mb-4 bg-white/5 ${color}`}>
          <Icon size={32} className="text-white" />
        </div>
        <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-200 transition-colors">{title}</h3>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          {description}
        </p>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
          Start Coding <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </div>
  </NavLink>
);

function Homepage() {
  const features = [
    {
      title: "JavaScript Compiler",
      description: "Run JavaScript code instantly. Perfect for learning logic and practicing algorithms.",
      icon: FaJs,
      to: "/editor/javascript",
      color: "text-yellow-400"
    },
    {
      title: "Python Compiler",
      description: "Leash out your logic with the easiest programming language. Ideal for data science and scripting.",
      icon: FaPython,
      to: "/editor/python",
      color: "text-blue-500"
    },
    {
      title: "Web Editor",
      description: "Real-time HTML, CSS, and JS editor. See your changes instantly as you type.",
      icon: FaHtml5,
      to: "/editor/html",
      color: "text-orange-500"
    },
    {
      title: "Dart Compiler",
      description: "Build mobile and web apps with Dart. The language behind Flutter.",
      icon: SiDart,
      to: "/editor/java", // Based on original route
      color: "text-cyan-400"
    },
    {
      title: "Voice to Code",
      description: "Speak your code! Use voice commands to write snippets and control the editor.",
      icon: FaMicrophone,
      to: "/editor/voice2text",
      color: "text-purple-400"
    },
    {
      title: "Image to Code",
      description: "Turn handwritten notes or screenshots into working code using AI.",
      icon: FaImage,
      to: "/editor/image2text",
      color: "text-green-400"
    },
  ];

  return (
    <div className="container mx-auto pb-20">
      {/* Hero Section */}
      <section className="py-20 text-left">
        <h1 className="text-5xl md:text-7xl font-sans font-extrabold tracking-tight text-white mb-6">
          Think. Speak. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Code. Repeat.
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
          The ultimate platform for coding enthusiasts. Compile languages, convert assets to code,
          and streamline your workflow with our advanced tools.
        </p>
        <div className="flex flex-wrap gap-4">
          <NavLink to="/editor/javascript">
            <button className="glass-button bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg shadow-blue-500/20">
              Start Coding Now
            </button>
          </NavLink>
        </div>
      </section>

      {/* Grid Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </section>

      {/* Footer / Credits */}
      <footer className="mt-20 pt-10 border-t border-white/10 text-center text-gray-500">
        <p>© 2026 CodoFile. Built for developers.</p>
      </footer>
    </div>
  )
}

export default Homepage