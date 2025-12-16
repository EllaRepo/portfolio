"use client";

import { motion } from "framer-motion";

const skillsData = [
    {
        category: "Frontend",
        items: ["React", "Next.js", "Vue ", "JavaScript", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
        category: "Backend",
        items: ["Django/Python", "Node.js", "Express", "REST APIs", "Scalable web application architecture"],
    },
    {
        category: "Databases",
        items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase"],
    },
    {
        category: "Tools & Platforms",
        items: ["Git", "GitHub", "Docker", "Kubernetes", "CI/CD", "Bitbucket"],
    },
    {
        category: "Automation & DevOps",
        items: ["Jenkins", "Automated calibration workflows", "Automated build processes", "Deployment and release management", "Automated deployment"],
    },
    {
        category: "Design",
        items: ["Figma", "UI/UX Design", "Responsive Design", "Web Accessibility"],
    },
    {
        category: "Embedded Systems & Firmware",
        items: ["Embedded software development", "Microcontroller programming (8/16/32-bit)", "Firmware design & implementation", "Driver development for MCU peripherals", "Code porting and hardware-level integration", "SPWM inverter firmware development", "Firmware loader/updater development", "Smart electric meter firmware (single-phase & three-phase)"],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="w-full py-24 px-6 md:px-12 bg-slate-950 relative overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                <h2
                    className="text-3xl md:text-5xl font-bold text-white mb-16 text-center md:text-left"
                >
                    Skills & Technologies
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skillsData.map((group, index) => (
                        <div
                            key={index}
                            className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:border-cyan-500/30 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-cyan-400 mb-6">{group.category}</h3>
                            <div className="flex flex-wrap gap-3">
                                {group.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 bg-slate-800 text-cyan-100 rounded-full text-sm font-medium border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-800/80 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
