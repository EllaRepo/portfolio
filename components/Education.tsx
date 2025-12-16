"use client";

import { motion } from "framer-motion";

const education = [
    {
        degree: "MSc in  Computer Engineering",
        school: "Addis Ababa Institute of Technology (AAiT)",
        year: "2022 — Present",
        details: "Addis Ababa, Ethiopia",
    },
    {
        degree: "Bachelor of Science in  Electrical Engineering (Computer)",
        school: "Addis Ababa Institute of Technology (AAiT)",
        year: "2010 - 2015",
        details: "Addis Ababa, Ethiopia",
    },
    {
        degree: "Certificate, Back-end web development",
        school: "ALX Software Engineering Programme",
        year: "2023 - 2024",
        details: "Online",
    },
    {
        degree: "Certificate, AI Starter Kit",
        school: "ALX Software Engineering Programme",
        year: "2025",
        details: "Online",
    },
];

export default function Education() {
    return (
        <section id="education" className="w-full py-24 px-6 md:px-12 bg-slate-950">
            <div className="max-w-6xl mx-auto">
                <h2
                    className="text-3xl md:text-5xl font-bold text-white mb-16 text-center md:text-left"
                >
                    Education
                </h2>

                <div className="space-y-6">
                    {education.map((edu, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 p-8 hover:border-cyan-500/50 transition-colors"
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                        {edu.degree}
                                    </h3>
                                    <p className="text-cyan-500 font-medium mt-1">{edu.school}</p>
                                </div>
                                <span className="text-gray-500 font-mono">{edu.year}</span>
                            </div>

                            <p className="text-gray-400">
                                {edu.details}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
