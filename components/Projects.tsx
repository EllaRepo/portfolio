"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        title: "simple_shell",
        category: "Shell",
        description: "A simple UNIX command interpreter capable of running the most common and basic UNIXcommands",
        tech: ["C"],
        links: { github: ' https://github.com/EllaRepo/simple_shell', demo: '#' },
        featured: false,
    },
    {
        title: "ResolveNow web App",
        category: "Full-Stack Web",
        description: "Web application system of a complaint registration and management where users signup and report their complaints on public infrastructures. Users also can follow the status of their complaint.",
        tech: ["Python/Django", "JavaScript/TypeScript", "HTML", "CSS", "PostgreSQL"],
        links: { github: 'https://github.com/EllaRepo/resolvenow', demo: 'https://resolvenow.onrender.com/' },
    },
    {
        title: "AirBnB_clone",
        category: "Full-Stack Web",
        description: "AirBnB_clone is a complete web application, integrating database storage, a back-end API, and front-end interfacing in a clone of AirBnB.",
        tech: ["Python", "HTML", "CSS"],
        links: { github: ' https://github.com/EllaRepo/AirBnB_clone', demo: '#' },
        featured: false,
    },
];

export default function Projects() {
    return (
        <section id="projects" className="w-full py-24 px-6 md:px-12 bg-slate-950 border-t border-slate-900">
            <div className="max-w-6xl mx-auto">
                <div
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center md:text-left">
                        Featured Projects
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
    return (
        <div
            className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10"
        >
            <div className="p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                    <span className="text-cyan-400 text-xs font-mono tracking-widest uppercase border border-cyan-500/20 px-2 py-1 rounded">
                        {project.category}
                    </span>
                    <div className="flex gap-4">
                        <a
                            href={project.links.github}
                        >
                            <Github size={20} className="text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors" />
                        </a>
                        <a
                            href={project.links.demo}
                        >
                            <ExternalLink size={20} className="text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors" />
                        </a>

                    </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t: string) => (
                        <span key={t} className="text-xs text-gray-500 font-mono hover:text-cyan-300 transition-colors">
                            #{t}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
