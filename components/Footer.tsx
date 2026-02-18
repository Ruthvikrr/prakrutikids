"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Heart, Instagram, Facebook, Youtube } from "lucide-react";
import Image from "next/image";

const contactItems = [
    {
        icon: MapPin,
        label: "Address",
        value: "123 Green Valley Road, Nature Nagar, Bangalore - 560001",
        color: "#3A2A80",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+91 98765 43210",
        color: "#7CC623",
        href: "tel:+919876543210",
    },
    {
        icon: Mail,
        label: "Email",
        value: "hello@prakrutikids.in",
        color: "#3A2A80",
        href: "mailto:hello@prakrutikids.in",
    },
    {
        icon: Clock,
        label: "School Hours",
        value: "Mon–Sat: 8:00 AM – 1:00 PM",
        color: "#7CC623",
    },
];

const socialLinks = [
    { icon: Instagram, label: "Instagram", href: "#", color: "#E1306C" },
    { icon: Facebook, label: "Facebook", href: "#", color: "#1877F2" },
    { icon: Youtube, label: "YouTube", href: "#", color: "#FF0000" },
];

interface FooterProps {
    onEnrollClick: () => void;
}

export default function Footer({ onEnrollClick }: FooterProps) {
    return (
        <footer id="contact" className="relative overflow-hidden">
            {/* SVG Wave Top */}
            <div className="wave-divider" style={{ background: "#E0F7FA" }}>
                <svg
                    viewBox="0 0 1440 100"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    style={{ display: "block", width: "100%" }}
                >
                    <path
                        d="M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 C1320,80 1380,50 1440,60 L1440,100 L0,100 Z"
                        fill="#3A2A80"
                    />
                </svg>
            </div>

            {/* Footer Content */}
            <div
                className="relative"
                style={{ background: "linear-gradient(135deg, #3A2A80 0%, #2A1E60 100%)" }}
            >
                {/* Decorative elements */}
                <div
                    className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
                    style={{ background: "radial-gradient(circle, #7CC623, transparent)" }}
                />
                <div
                    className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
                    style={{ background: "radial-gradient(circle, #FFD700, transparent)" }}
                />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

                        {/* Brand Column */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            {/* Logo */}
                            <div className="flex items-center gap-3 mb-6">
                                <Image
                                    src="/logo.png"
                                    alt="Prakruti Kids Logo"
                                    width={90}
                                    height={90}
                                    className="object-contain flex-shrink-0"
                                />
                                <div>
                                    <div
                                        className="text-2xl font-black text-white leading-none"
                                        style={{ fontFamily: "Nunito, sans-serif" }}
                                    >
                                        Prakruti{" "}
                                        <span style={{ color: "#7CC623" }}>Kids</span>
                                    </div>
                                    <div
                                        className="text-xs text-white/60 mt-0.5"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Enriching Knowledge & Creativity
                                    </div>
                                </div>
                            </div>

                            <p
                                className="text-white/70 text-sm leading-relaxed mb-6"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                A nature-inspired preschool where every child's unique potential
                                is nurtured through play, creativity, and joyful learning experiences.
                            </p>

                            {/* Social Links */}
                            <div className="flex gap-3">
                                {socialLinks.map((social) => {
                                    const Icon = social.icon;
                                    return (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            whileHover={{ scale: 1.15, y: -3 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                                            style={{ background: "rgba(255, 255, 255, 0.1)" }}
                                            aria-label={social.label}
                                        >
                                            <Icon className="w-4 h-4 text-white" strokeWidth={2} />
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Contact Column */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <h3
                                className="text-lg font-black text-white mb-6"
                                style={{ fontFamily: "Nunito, sans-serif" }}
                            >
                                Get In Touch 📬
                            </h3>
                            <div className="space-y-4">
                                {contactItems.map((item) => {
                                    const Icon = item.icon;
                                    const content = (
                                        <div className="flex items-start gap-3 group">
                                            <div
                                                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                                                style={{ background: `${item.color}25` }}
                                            >
                                                <Icon className="w-4 h-4" style={{ color: item.color }} strokeWidth={2.5} />
                                            </div>
                                            <div>
                                                <div
                                                    className="text-xs text-white/50 mb-0.5"
                                                    style={{ fontFamily: "Inter, sans-serif" }}
                                                >
                                                    {item.label}
                                                </div>
                                                <div
                                                    className="text-sm text-white/85 group-hover:text-white transition-colors"
                                                    style={{ fontFamily: "Inter, sans-serif" }}
                                                >
                                                    {item.value}
                                                </div>
                                            </div>
                                        </div>
                                    );

                                    return item.href ? (
                                        <a key={item.label} href={item.href} className="block">
                                            {content}
                                        </a>
                                    ) : (
                                        <div key={item.label}>{content}</div>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* CTA Column */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h3
                                className="text-lg font-black text-white mb-4"
                                style={{ fontFamily: "Nunito, sans-serif" }}
                            >
                                Ready to Join? 🌱
                            </h3>
                            <p
                                className="text-white/70 text-sm mb-6 leading-relaxed"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Give your child the gift of a joyful, nature-inspired education.
                                Admissions for 2024–25 are now open!
                            </p>

                            <motion.button
                                onClick={onEnrollClick}
                                whileHover={{ scale: 1.05, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full py-4 rounded-2xl text-white font-bold text-base mb-4"
                                style={{
                                    fontFamily: "Nunito, sans-serif",
                                    background: "linear-gradient(135deg, #7CC623 0%, #96D63D 100%)",
                                    boxShadow: "0 8px 30px rgba(124, 198, 35, 0.3)",
                                }}
                            >
                                ✨ Enroll Now — It's Free!
                            </motion.button>

                            <motion.a
                                href="https://wa.me/919876543210"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl font-bold text-sm"
                                style={{
                                    fontFamily: "Nunito, sans-serif",
                                    background: "#25D366",
                                    color: "white",
                                }}
                            >
                                💬 Chat on WhatsApp
                            </motion.a>

                            {/* Trust badges */}
                            <div className="mt-6 flex flex-wrap gap-2">
                                {["🏆 Award Winning", "🌿 Eco-Certified", "❤️ Parent Loved"].map((badge) => (
                                    <span
                                        key={badge}
                                        className="px-3 py-1 rounded-full text-xs font-semibold"
                                        style={{
                                            background: "rgba(255, 255, 255, 0.1)",
                                            color: "rgba(255, 255, 255, 0.8)",
                                            fontFamily: "Inter, sans-serif",
                                        }}
                                    >
                                        {badge}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Bottom Bar */}
                    <div
                        className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
                        style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
                    >
                        <p
                            className="text-white/50 text-xs text-center sm:text-left"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            © 2024 Prakruti Kids. All rights reserved. Made with{" "}
                            <Heart className="w-3 h-3 inline text-red-400" /> for little learners.
                        </p>
                        <div className="flex gap-4">
                            {["Privacy Policy", "Terms of Use", "Sitemap"].map((link) => (
                                <a
                                    key={link}
                                    href="#"
                                    className="text-white/40 hover:text-white/70 text-xs transition-colors"
                                    style={{ fontFamily: "Inter, sans-serif" }}
                                >
                                    {link}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
