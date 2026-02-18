"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Sparkles, Heart, Sun } from "lucide-react";
import Image from "next/image";

interface HeroSectionProps {
    onEnrollClick: () => void;
}

const floatingEmojis = [
    { emoji: "🌿", top: "10%", left: "5%", delay: 0, className: "float-1" },
    { emoji: "⭐", top: "20%", right: "8%", delay: 1, className: "float-2" },
    { emoji: "🌸", top: "60%", left: "3%", delay: 0.5, className: "float-3" },
    { emoji: "🦋", top: "75%", right: "5%", delay: 1.5, className: "float-4" },
    { emoji: "🌻", top: "40%", right: "3%", delay: 0.8, className: "float-1" },
    { emoji: "🍃", top: "85%", left: "8%", delay: 2, className: "float-2" },
];

export default function HeroSection({ onEnrollClick }: HeroSectionProps) {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden"
            style={{ background: "linear-gradient(160deg, #E0F7FA 0%, #f0fdf4 40%, #ffffff 100%)" }}
        >
            {/* Background Decorative Circles */}
            <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
                style={{ background: "radial-gradient(circle, #7CC623, transparent)" }} />
            <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
                style={{ background: "radial-gradient(circle, #3A2A80, transparent)" }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
                style={{ background: "radial-gradient(circle, #FFD700, transparent)" }} />

            {/* Floating Emojis */}
            {floatingEmojis.map((item, i) => (
                <div
                    key={i}
                    className={`absolute text-3xl select-none pointer-events-none ${item.className}`}
                    style={{
                        top: item.top,
                        left: "left" in item ? item.left : undefined,
                        right: "right" in item ? item.right : undefined,
                    }}
                >
                    {item.emoji}
                </div>
            ))}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left: Text Content */}
                    <div className="order-2 lg:order-1">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                            style={{
                                background: "rgba(124, 198, 35, 0.15)",
                                color: "#5EA010",
                                border: "1.5px solid rgba(124, 198, 35, 0.3)",
                                fontFamily: "Inter, sans-serif",
                            }}
                        >
                            <span className="w-2 h-2 rounded-full bg-[#7CC623] animate-pulse" />
                            🌱 Admissions Open 2024–25
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6"
                            style={{ fontFamily: "Nunito, sans-serif", color: "#3A2A80" }}
                        >
                            Enriching{" "}
                            <span
                                className="relative inline-block"
                                style={{ color: "#7CC623" }}
                            >
                                Knowledge
                                <svg
                                    className="absolute -bottom-2 left-0 w-full"
                                    viewBox="0 0 200 12"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M2 9C50 3 100 3 198 9"
                                        stroke="#FFD700"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                            {" & "}
                            <span style={{ color: "#3A2A80" }}>Creativity</span>
                        </motion.h1>

                        {/* Subtext */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Where little minds bloom through nature, play, and wonder.
                            We nurture every child's unique spark in a safe, joyful environment
                            designed to inspire lifelong curiosity.
                        </motion.p>

                        {/* Stats Row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex flex-wrap gap-6 mb-10"
                        >
                            {[
                                { value: "500+", label: "Happy Kids", icon: "😊" },
                                { value: "15+", label: "Years of Joy", icon: "🌟" },
                                { value: "98%", label: "Parent Trust", icon: "❤️" },
                            ].map((stat) => (
                                <div key={stat.label} className="flex items-center gap-3">
                                    <div
                                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
                                        style={{ background: "rgba(58, 42, 128, 0.08)" }}
                                    >
                                        {stat.icon}
                                    </div>
                                    <div>
                                        <div
                                            className="text-2xl font-black"
                                            style={{ fontFamily: "Nunito, sans-serif", color: "#3A2A80" }}
                                        >
                                            {stat.value}
                                        </div>
                                        <div className="text-xs text-gray-500 font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
                                            {stat.label}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-wrap gap-4"
                        >
                            <motion.button
                                onClick={onEnrollClick}
                                whileHover={{ scale: 1.05, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-lg shadow-green-soft transition-all duration-200"
                                style={{
                                    fontFamily: "Nunito, sans-serif",
                                    background: "linear-gradient(135deg, #7CC623 0%, #96D63D 100%)",
                                    boxShadow: "0 10px 40px rgba(124, 198, 35, 0.4)",
                                }}
                            >
                                Enroll Now
                                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                            </motion.button>

                            <motion.a
                                href="#why-us"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.querySelector("#why-us")?.scrollIntoView({ behavior: "smooth" });
                                }}
                                whileHover={{ scale: 1.05, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg border-2 transition-all duration-200"
                                style={{
                                    fontFamily: "Nunito, sans-serif",
                                    color: "#3A2A80",
                                    borderColor: "#3A2A80",
                                    background: "rgba(58, 42, 128, 0.05)",
                                }}
                            >
                                Discover More ✨
                            </motion.a>
                        </motion.div>
                    </div>

                    {/* Right: Blob Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="order-1 lg:order-2 flex justify-center items-center relative"
                    >
                        {/* Outer decorative ring */}
                        <div
                            className="absolute w-[420px] h-[420px] sm:w-[500px] sm:h-[500px] rounded-full opacity-20"
                            style={{
                                background: "conic-gradient(from 0deg, #7CC623, #3A2A80, #FFD700, #7CC623)",
                                animation: "spin 20s linear infinite",
                            }}
                        />

                        {/* Blob image container */}
                        <motion.div
                            className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] blob-shape overflow-hidden"
                            style={{
                                background: "linear-gradient(135deg, #E0F7FA, #d1fae5)",
                                boxShadow: "0 30px 80px rgba(58, 42, 128, 0.2)",
                            }}
                            animate={{
                                borderRadius: [
                                    "60% 40% 30% 70% / 60% 30% 70% 40%",
                                    "30% 60% 70% 40% / 50% 60% 30% 60%",
                                    "50% 60% 30% 60% / 30% 40% 70% 50%",
                                    "60% 40% 30% 70% / 60% 30% 70% 40%",
                                ],
                            }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80"
                                alt="Happy child learning at Prakruti Kids"
                                fill
                                className="object-cover"
                                sizes="(max-width: 640px) 340px, 420px"
                                priority
                            />
                        </motion.div>

                        {/* Floating badges */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 }}
                            className="absolute -right-4 top-1/4 bg-white rounded-3xl px-4 py-3 shadow-card float-2"
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">🌿</span>
                                <div>
                                    <div className="text-xs font-bold text-[#3A2A80]" style={{ fontFamily: "Nunito, sans-serif" }}>Nature-Based</div>
                                    <div className="text-xs text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>Learning</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 }}
                            className="absolute -left-4 bottom-1/4 bg-white rounded-3xl px-4 py-3 shadow-card float-3"
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">⭐</span>
                                <div>
                                    <div className="text-xs font-bold text-[#3A2A80]" style={{ fontFamily: "Nunito, sans-serif" }}>Top Rated</div>
                                    <div className="text-xs text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>School 2024</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2 }}
                            className="absolute top-0 left-1/4 bg-[#FFD700] rounded-full px-3 py-1.5 shadow-card float-1"
                        >
                            <span className="text-xs font-bold text-[#3A2A80]" style={{ fontFamily: "Nunito, sans-serif" }}>
                                🎨 Creative Play
                            </span>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Wave */}
            <div className="absolute bottom-0 left-0 right-0 wave-divider">
                <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path
                        d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
                        fill="white"
                    />
                </svg>
            </div>
        </section>
    );
}
