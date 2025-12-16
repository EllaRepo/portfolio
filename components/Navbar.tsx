"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Navbar() {
    const links = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Experience", href: "#experience" },
        { name: "Education", href: "#education" },
        { name: "Projects", href: "#projects" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-slate-900/80 backdrop-blur-md border-b border-white/5"
        >
            <div className="flex items-center">
                <Link href="/">
                    <Image
                        src="/logo.svg"
                        alt="Eliab Logo"
                        width={48}
                        height={48}
                        className="hover:opacity-80 transition-opacity object-contain"
                    />
                </Link>
            </div>

            <div className="flex items-center gap-8">
                <ul className="hidden md:flex space-x-8 text-gray-300 font-medium">
                    {links.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                className="hover:text-cyan-400 transition-colors text-sm"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                <Link
                    href="#contact"
                    className="px-5 py-2 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                >
                    Contact
                </Link>
            </div>
        </motion.nav>
    );
}
