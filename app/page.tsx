"use client";

import Navbar from "../components/Navbar";
import { ArrowDown } from "lucide-react";
import About from "../components/About";
import ProcessOrbit from "../components/ProcessOrbit";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 space-y-8"
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white mb-2">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Eliab Erango
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A passionate full-stack developer crafting reliable firmware, scalable, maintainable and robust web applications with a focus on performance, efficiency, and real-world impact.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <Link
              href="#experience"
              className="px-8 py-3.5 bg-cyan-500 text-slate-900 font-bold rounded-lg hover:bg-cyan-400 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              View My Experience
            </Link>
            <Link
              href="https://drive.google.com/file/d/1nZyGkVQ6ikkZGriKQ-PBBCRw2dkrld3V/view?usp=sharing" // Placeholder path
              target="_blank"
              className="px-8 py-3.5 bg-transparent border border-slate-700 text-white font-medium rounded-lg hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300"
            >
              Download CV
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1, duration: 1.5, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cyan-400"
        >
          <ArrowDown size={32} />
        </motion.div>
      </section>

      {/* Main Content Sections */}
      <div className="relative z-10">
        <About />
        <div className="w-full bg-slate-950 py-12 flex justify-center">
          <ProcessOrbit />
        </div>
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}



function SocialIcon({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      className="p-3 border border-gray-700 rounded-full text-gray-400 hover:text-white hover:border-gold transition-all duration-300 hover:scale-110"
    >
      {icon}
    </a>
  );
}
