"use client";

import { Mail, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Contact() {
    return (
        <footer id="contact" className="bg-slate-900/80 w-full py-12 px-6 md:px-12 bg-slate-950 border-t border-slate-900">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                {/* Column 1: Portfolio Info */}
                <div className="space-y-4">
                    <Link href="/" className="inline-block">
                        <div className="relative w-12 h-12">
                            <Image
                                src="/logo.svg"
                                alt="Eliab Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </Link>
                    <p className="text-gray-400 max-w-xs leading-relaxed">
                        Full-stack developer passionate about creating beautiful web experiences.
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-white">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#about" className="hover:text-cyan-400 transition-colors">About</a></li>
                        <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a></li>
                        <li><a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a></li>
                    </ul>
                </div>

                {/* Column 3: Connect */}
                <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-white">Connect</h4>
                    <div className="flex gap-4">
                        <SocialButton icon={<Mail size={20} />} href="mailto:eliaberango@gmail.com" />
                        <SocialButton icon={<Github size={20} />} href="https://github.com/EllaRepo" />
                        <SocialButton icon={<Linkedin size={20} />} href="https://www.linkedin.com/in/eliab-erango-189b4a85/" />
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto pt-8 border-t border-slate-900 text-center text-gray-600 text-sm">
                <p>&copy; {new Date().getFullYear()} Eliab Erango. All rights reserved.</p>
            </div>
        </footer>
    );
}

function SocialButton({ icon, href }: { icon: React.ReactNode; href: string }) {
    return (
        <a
            href={href}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 text-cyan-400 hover:bg-cyan-500 hover:text-slate-900 transition-all duration-300"
        >
            {icon}
        </a>
    );
}
