"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="w-full py-24 px-6 md:px-12 bg-slate-950/30">
            <div className="max-w-6xl mx-auto">
                <h2
                    className="text-3xl md:text-5xl font-bold text-white mb-16 text-center md:text-left"
                >
                    About Me
                    <h4 className="text-xl md:text-2xl text-slate-400 mt-2">
                        From Embedded Precision to Full-Stack Excellence.
                    </h4>
                </h2>


                <div className="flex flex-col md:flex-row gap-16 items-start">
                    <div
                        className="flex-1 space-y-6 text-gray-400 text-lg leading-relaxed"
                    >
                        <p>
                            I'm a full-stack developer with a passion for creating elegant solutions to complex problems.
                            With 8+ years of of balanced experience in embedded systems and full-stack web development.
                        </p>
                        <p>
                            Practically demonstrated in designing and developing low-level firmware for microcontrollers and designing and maintaining feature rich web applications and developing scalable RESTful APIs.
                        </p>
                        <p>
                            Dedicated to improving efficiency through the use of advanced code optimizations, strategic project refactoring, and delivering robust, high-availability software solutions on a variety of technology stacks.
                        </p>
                        <p>
                            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying the outdoors.
                        </p>
                    </div>

                    <div
                        className="flex-1 w-full"
                    >
                        {/* Profile Image Placeholder matching the designated style */}
                        <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 group">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10" />
                            <div className="absolute inset-0 flex items-center justify-center z-20">
                                <img src="my-photo.png" alt="Profile Image" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute inset-0 bg-cyan-500/5 group-hover:bg-cyan-500/10 transition-colors duration-500" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
