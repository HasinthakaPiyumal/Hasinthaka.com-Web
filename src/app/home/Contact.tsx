import React from "react";
import { Mail, MapPin, Github, Linkedin, FileText } from "lucide-react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import ContactForm from "./ContactForm";

export default function ContactSection() {
    return (
        <section id="contact" className="min-h-screen w-full relative bg-gradient-to-b from-gray-950 to-gray-900 py-4 sm:py-12 overflow-hidden">
            {/* Background elements - Keep for all screen sizes */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-600/5 rounded-full blur-[100px]" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center">
                {/* Section header - Added for better structure */}

                <div className="text-center sm:mb-4">
                    <div className="text-center sm:mb-4">
                        <h2 className="text-2xl font-bold text-white mb-2">
                            Contact <span className="text-blue-400">Me</span>
                        </h2>
                        <div className="w-24 h-1 bg-blue-400 mx-auto mb-2"></div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-8 w-full max-w-5xl">
                    {/* Contact Info Column */}
                    <div data-reveal="stagger" className="md:col-span-2">
                        <div className="bg-gray-900/50 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-800 h-full">
                            <div data-reveal-child style={{ "--reveal-delay": "0.0s" } as React.CSSProperties} className="mb-4 sm:mb-8">
                                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-4">Contact Information</h3>
                                <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-6">
                                    Feel free to reach out through any of these channels. I'll get back to you as soon as possible.
                                </p>

                                <div className="space-y-3 sm:space-y-4">
                                    <div data-reveal-child style={{ "--reveal-delay": "0.1s" } as React.CSSProperties} className="flex items-start">
                                        <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 mr-3 sm:mr-4">
                                            <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs">Email</p>
                                            <a href="mailto:hasinthakapiyumal@gmail.com" className="text-white text-xs sm:text-sm hover:text-blue-400 transition-colors">
                                                hasinthakapiyumal@gmail.com
                                            </a>
                                        </div>
                                    </div>

                                    <div data-reveal-child style={{ "--reveal-delay": "0.2s" } as React.CSSProperties} className="flex items-start">
                                        <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 mr-3 sm:mr-4">
                                            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs">Location</p>
                                            <p className="text-white text-xs sm:text-sm">Sri Lanka</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div data-reveal-child style={{ "--reveal-delay": "0.3s" } as React.CSSProperties}>
                                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-4">Connect With Me</h3>
                                <div className="grid grid-cols-4 xs:grid-cols-3 gap-2 sm:gap-3">
                                    <SocialLink
                                        href="https://github.com/HasinthakaPiyumal"
                                        icon={<Github className="w-3 h-3 sm:w-5 sm:h-5" />}
                                        label="GitHub"
                                        color="from-gray-600 to-gray-700"
                                    />
                                    <SocialLink
                                        href="https://www.linkedin.com/in/hasinthaka-piyumal"
                                        icon={<Linkedin className="w-3 h-3 sm:w-5 sm:h-5" />}
                                        label="LinkedIn"
                                        color="from-blue-600 to-blue-700"
                                    />
                                    {/* <SocialLink
                                        href="https://www.facebook.com/100082670280048"
                                        icon={<Facebook className="w-3 h-3 sm:w-5 sm:h-5" />}
                                        label="Facebook"
                                        color="from-blue-500 to-blue-600"
                                    /> */}
                                    <SocialLink
                                        href="https://wa.me/94763215389"
                                        icon={<IconBrandWhatsapp className="w-3 h-3 sm:w-5 sm:h-5" />}
                                        label="Whatsapp"
                                        color="from-green-500 to-green-700"
                                    />
                                    <SocialLink
                                        href="https://hasinthaka.medium.com"
                                        icon={<FileText className="w-3 h-3 sm:w-5 sm:h-5" />}
                                        label="Medium"
                                        color="from-gray-700 to-gray-800"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form Column */}
                    <div data-reveal="left" style={{ "--reveal-delay": "0.2s" } as React.CSSProperties} className="md:col-span-3">
                        <div className="bg-gray-900/50 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-800 relative overflow-hidden">
                            {/* Gradient decorations - keep but make smaller on mobile */}
                            <div className="absolute -top-5 sm:-top-10 -right-5 sm:-right-10 w-20 sm:w-40 h-20 sm:h-40 bg-gradient-to-br from-blue-600/20 to-transparent rounded-full blur-xl sm:blur-2xl" />
                            <div className="absolute -bottom-5 sm:-bottom-10 -left-5 sm:-left-10 w-20 sm:w-40 h-20 sm:h-40 bg-gradient-to-br from-purple-600/20 to-transparent rounded-full blur-xl sm:blur-2xl" />

                            <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-6">Send Me a Message</h3>

                            <ContactForm />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </section>
    );
}

function SocialLink({ href, icon, label, color }: { href: string; icon: React.ReactNode; label: string; color: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center justify-center p-1 sm:p-2 sm:px-4 rounded-lg bg-gray-800/50 hover:bg-gray-800/80 transition-all duration-300"
        >
            <div className={`flex items-center justify-center w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br ${color} mb-0.5 sm:mb-1 group-hover:scale-110 transition-transform duration-300`}>
                {icon}
            </div>
            <span className="text-[8px] sm:text-xs text-gray-400 group-hover:text-white transition-colors">{label}</span>
        </a>
    );
}

function Footer() {
    return (
        <footer className="mt-4 z-10 absolute bottom-2 sm:bottom-4 w-full">
            <div className="container mx-auto px-4">
                <div className="border-t border-gray-800 pt-2 sm:pt-4">
                    {/* Copyright */}
                    <div className="text-center">
                        <p className="text-[10px] sm:text-xs text-gray-500">
                            © {new Date().getFullYear()} Hasinthaka Piyumal. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

