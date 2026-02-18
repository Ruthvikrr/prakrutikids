"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Why Us", href: "#why-us" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
];

interface NavbarProps {
    onEnrollClick: () => void;
}

export default function Navbar({ onEnrollClick }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setMobileOpen(false);
        setActiveLink(href.replace("#", ""));
        const el = document.querySelector(href);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "glass shadow-indigo-soft py-3"
                    : "bg-transparent py-5"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <motion.div
                            className="flex items-center gap-3 cursor-pointer"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleNavClick("#home")}
                        >
                            <Image
                                src="/logo.png"
                                alt="Prakruti Kids Logo"
                                width={72}
                                height={72}
                                className="object-contain flex-shrink-0"
                                priority
                            />
                            <div className="hidden sm:block">
                                <span
                                    className="text-xl font-black leading-none"
                                    style={{ fontFamily: "Nunito, sans-serif", color: "#3A2A80" }}
                                >
                                    Prakruti
                                </span>
                                <span
                                    className="text-xl font-black leading-none ml-1"
                                    style={{ fontFamily: "Nunito, sans-serif", color: "#7CC623" }}
                                >
                                    Kids
                                </span>
                            </div>
                        </motion.div>


                        {/* Desktop Nav Links */}
                        <div className="hidden md:flex items-center gap-2">
                            {navLinks.map((link) => (
                                <motion.button
                                    key={link.href}
                                    onClick={() => handleNavClick(link.href)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${activeLink === link.href.replace("#", "")
                                        ? "bg-[#3A2A80] text-white shadow-indigo-soft"
                                        : "text-[#3A2A80] hover:bg-[#3A2A80]/10"
                                        }`}
                                    style={{ fontFamily: "Inter, sans-serif" }}
                                >
                                    {link.label}
                                </motion.button>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <div className="hidden md:flex items-center gap-3">
                            <motion.button
                                onClick={onEnrollClick}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-2.5 rounded-full text-sm font-bold text-white shadow-green-soft transition-all duration-200"
                                style={{
                                    fontFamily: "Nunito, sans-serif",
                                    background: "linear-gradient(135deg, #7CC623 0%, #96D63D 100%)",
                                }}
                            >
                                ✨ Enroll Now
                            </motion.button>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <motion.button
                            className="md:hidden w-10 h-10 rounded-full bg-[#3A2A80]/10 flex items-center justify-center"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            whileTap={{ scale: 0.9 }}
                        >
                            {mobileOpen ? (
                                <X className="w-5 h-5 text-[#3A2A80]" strokeWidth={2.5} />
                            ) : (
                                <Menu className="w-5 h-5 text-[#3A2A80]" strokeWidth={2.5} />
                            )}
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed top-[72px] left-4 right-4 z-40 glass rounded-3xl p-6 shadow-indigo-soft"
                    >
                        <div className="flex flex-col gap-3">
                            {navLinks.map((link, i) => (
                                <motion.button
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.07 }}
                                    onClick={() => handleNavClick(link.href)}
                                    className="text-left px-5 py-3 rounded-2xl text-[#3A2A80] font-semibold hover:bg-[#3A2A80]/10 transition-colors"
                                    style={{ fontFamily: "Inter, sans-serif" }}
                                >
                                    {link.label}
                                </motion.button>
                            ))}
                            <motion.button
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: navLinks.length * 0.07 }}
                                onClick={() => { setMobileOpen(false); onEnrollClick(); }}
                                whileTap={{ scale: 0.95 }}
                                className="mt-2 px-6 py-3 rounded-full text-white font-bold text-center shadow-green-soft"
                                style={{
                                    fontFamily: "Nunito, sans-serif",
                                    background: "linear-gradient(135deg, #7CC623 0%, #96D63D 100%)",
                                }}
                            >
                                ✨ Enroll Now
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
