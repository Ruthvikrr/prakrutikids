"use client";

import { motion } from "framer-motion";
import { Shield, Leaf, Palette, ArrowRight } from "lucide-react";

const cards = [
    {
        icon: Shield,
        emoji: "🛡️",
        title: "Safe & Secure",
        description:
            "CCTV-monitored campus, trained staff, and child-safe infrastructure ensure your little one is always protected. We follow strict safety protocols so parents can have complete peace of mind.",
        color: "#3A2A80",
        bgColor: "rgba(58, 42, 128, 0.06)",
        borderColor: "rgba(58, 42, 128, 0.15)",
        shadowColor: "rgba(58, 42, 128, 0.15)",
        tag: "100% Safe",
        tagBg: "rgba(58, 42, 128, 0.1)",
        tagColor: "#3A2A80",
        features: ["CCTV Monitored", "Trained Staff", "Safe Infrastructure"],
    },
    {
        icon: Leaf,
        emoji: "🌿",
        title: "Nature-Based Learning",
        description:
            "Our outdoor classrooms, garden spaces, and nature walks connect children with the living world. We believe hands-on experiences in nature build curiosity, resilience, and environmental awareness.",
        color: "#7CC623",
        bgColor: "rgba(124, 198, 35, 0.06)",
        borderColor: "rgba(124, 198, 35, 0.2)",
        shadowColor: "rgba(124, 198, 35, 0.15)",
        tag: "Eco-Friendly",
        tagBg: "rgba(124, 198, 35, 0.12)",
        tagColor: "#5EA010",
        features: ["Outdoor Classrooms", "Garden Activities", "Nature Walks"],
        featured: true,
    },
    {
        icon: Palette,
        emoji: "🎨",
        title: "Creative Expression",
        description:
            "Art, music, drama, and storytelling are woven into every day. We celebrate each child's unique voice and encourage self-expression through a rich variety of creative activities and projects.",
        color: "#FFD700",
        bgColor: "rgba(255, 215, 0, 0.06)",
        borderColor: "rgba(255, 215, 0, 0.3)",
        shadowColor: "rgba(255, 215, 0, 0.2)",
        tag: "Award Winning",
        tagBg: "rgba(255, 215, 0, 0.15)",
        tagColor: "#B8860B",
        features: ["Art & Craft", "Music & Drama", "Storytelling"],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    },
};

export default function WhyUsSection() {
    return (
        <section
            id="why-us"
            className="relative py-24 overflow-hidden"
            style={{ background: "white" }}
        >
            {/* Background decorations */}
            <div
                className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-30 blur-3xl pointer-events-none"
                style={{ background: "radial-gradient(circle, #E0F7FA, transparent)" }}
            />
            <div
                className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ background: "radial-gradient(circle, #d1fae5, transparent)" }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
                        style={{
                            background: "rgba(124, 198, 35, 0.12)",
                            color: "#5EA010",
                            border: "1.5px solid rgba(124, 198, 35, 0.25)",
                            fontFamily: "Inter, sans-serif",
                        }}
                    >
                        🌟 Why Parents Love Us
                    </div>
                    <h2
                        className="text-4xl sm:text-5xl font-black mb-4"
                        style={{ fontFamily: "Nunito, sans-serif", color: "#3A2A80" }}
                    >
                        Why Choose{" "}
                        <span style={{ color: "#7CC623" }}>Prakruti Kids?</span>
                    </h2>
                    <p
                        className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        We go beyond academics. Our holistic approach nurtures the whole child —
                        mind, body, and spirit — in a joyful, nature-rich environment.
                    </p>
                </motion.div>

                {/* Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {cards.map((card) => {
                        return (
                            <motion.div
                                key={card.title}
                                variants={cardVariants}
                                whileHover={{ y: -12, scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className={`relative rounded-3xl p-8 border cursor-pointer group ${card.featured ? "ring-2 ring-[#7CC623]/30" : ""
                                    }`}
                                style={{
                                    background: card.bgColor,
                                    borderColor: card.borderColor,
                                    boxShadow: `0 8px 40px ${card.shadowColor}`,
                                }}
                            >
                                {/* Featured Badge */}
                                {card.featured && (
                                    <div
                                        className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                                        style={{ background: "linear-gradient(135deg, #7CC623, #96D63D)" }}
                                    >
                                        ⭐ Most Popular
                                    </div>
                                )}

                                {/* Tag */}
                                <div
                                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold mb-6"
                                    style={{ background: card.tagBg, color: card.tagColor }}
                                >
                                    {card.tag}
                                </div>

                                {/* Icon */}
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300"
                                    style={{ background: `${card.color}15` }}
                                >
                                    {card.emoji}
                                </div>

                                {/* Title */}
                                <h3
                                    className="text-2xl font-black mb-3"
                                    style={{ fontFamily: "Nunito, sans-serif", color: card.color }}
                                >
                                    {card.title}
                                </h3>

                                {/* Description */}
                                <p
                                    className="text-gray-600 leading-relaxed mb-6 text-sm"
                                    style={{ fontFamily: "Inter, sans-serif" }}
                                >
                                    {card.description}
                                </p>

                                {/* Features */}
                                <ul className="space-y-2">
                                    {card.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-center gap-2 text-sm font-medium"
                                            style={{ fontFamily: "Inter, sans-serif", color: "#374151" }}
                                        >
                                            <span
                                                className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
                                                style={{ background: `${card.color}20`, color: card.color }}
                                            >
                                                ✓
                                            </span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* Hover Arrow */}
                                <div
                                    className="mt-6 flex items-center gap-1 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    style={{ color: card.color }}
                                >
                                    Learn more <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-16"
                >
                    <p
                        className="text-gray-500 text-sm mb-4"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Join 500+ families who trust Prakruti Kids 🌱
                    </p>
                    <div className="flex justify-center gap-1">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-[#FFD700] text-xl sparkle" style={{ animationDelay: `${i * 0.2}s` }}>
                                ★
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Top Wave */}
            <div className="absolute top-0 left-0 right-0 wave-divider rotate-180">
                <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path
                        d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,15 1440,30 L1440,60 L0,60 Z"
                        fill="white"
                    />
                </svg>
            </div>
        </section>
    );
}
