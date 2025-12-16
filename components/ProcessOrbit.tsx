"use client";

import { motion } from "framer-motion";

const steps = [
    { id: 1, label: "IDEATE" },
    { id: 2, label: "DESIGN" },
    { id: 3, label: "CODE" },
    { id: 4, label: "TEST" },
    { id: 5, label: "DEPLOY" },
];

export default function ProcessOrbit() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 lg:gap-12 mt-16 pb-8">
            {steps.map((step, index) => (
                <OrbitItem key={step.id} label={step.label} delay={index * 0.2} />
            ))}
        </div>
    );
}

function OrbitItem({ label, delay }: { label: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{
                scale: 1.3,
                filter: "drop-shadow(0 0 15px rgba(6,182,212,0.6))"
            }}
            transition={{ duration: 0.5, delay }}
            className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center group cursor-pointer"
        >
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-dashed border-white/20 rounded-full group-hover:border-cyan-400/80 transition-colors duration-300"
            />

            <div className="absolute inset-2 border border-white/5 rounded-full bg-slate-900/50 backdrop-blur-sm group-hover:bg-cyan-900/20 transition-colors" />

            <span className="text-xs md:text-sm font-medium tracking-widest text-cyan-500 group-hover:text-cyan-300 uppercase z-10 transition-colors">
                {label}
            </span>

            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
            >
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            </motion.div>

        </motion.div>
    );
}
