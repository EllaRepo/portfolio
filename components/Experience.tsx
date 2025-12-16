"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        title: "Senior Full-Stack Developer",
        company: "Self-employed",
        dates: "Apr 2024 - Present",
        description: "Delivered scalable full-stack solutions including rental marketplaces, civic complaint systems, UI redesigns, and data-driven web apps.",

    },
    {
        title: "Senior Software Engineer",
        company: "Epana Technologies",
        dates: "Feb 2020 - Jan 2023",
        description: "Built cross-platform payroll management software and developed embedded firmware for SPWM solar inverters, GSM-enabled electric meters, and microcontroller peripherals, including driver development, code porting, and hardware-level system integration.",
    },
    {
        title: "Software Engineer",
        company: "dVentus Technologies",
        dates: "Sep 2015 - Dec 2019",
        description: "Led development of single- and three-phase smart electric meter firmware, mentoring trainees and delivering COSEM/DLMS communication stacks, firmware loaders, automated builds, and calibration automation achieving 80% time reduction. Optimized code, performed debugging and testing, customized meter data applications, supported pilot deployments, and implemented customer requirements across embedded and desktop systems.",
    },
];

export default function Experience() {
    return (
        <section id="experience" className="w-full py-24 px-6 md:px-12 bg-slate-950/50">
            <div className="max-w-4xl mx-auto">
                <h2
                    className="text-3xl md:text-5xl font-bold text-white mb-16"
                >
                    Experience
                </h2>

                <div className="relative border-l-2 border-slate-800 ml-3 md:ml-6 space-y-12">
                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500" />

                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                                <h3 className="text-xl md:text-2xl font-bold text-white">
                                    {exp.title} <span className="text-cyan-400">@ {exp.company}</span>
                                </h3>
                                <span className="text-sm font-mono text-gray-500 mt-1 sm:mt-0">{exp.dates}</span>
                            </div>

                            <p className="text-gray-400 leading-relaxed max-w-2xl">
                                {exp.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
