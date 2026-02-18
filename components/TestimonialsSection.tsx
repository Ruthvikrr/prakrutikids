"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        name: "Priya Sharma",
        childClass: "Parent of Arjun, Nursery",
        avatar: "👩",
        rating: 5,
        quote:
            "Prakruti Kids has been a blessing for our family. Arjun loves going to school every single day — that says everything! The nature-based curriculum has made him so curious and observant.",
        color: "#3A2A80",
        bg: "rgba(58, 42, 128, 0.05)",
    },
    {
        name: "Rahul & Meena Patel",
        childClass: "Parents of Diya, LKG",
        avatar: "👨‍👩‍👧",
        rating: 5,
        quote:
            "The teachers here are incredibly warm and attentive. Diya has blossomed into a confident, creative child. The art and music programs are outstanding — she comes home singing every day!",
        color: "#7CC623",
        bg: "rgba(124, 198, 35, 0.05)",
    },
    {
        name: "Ananya Krishnan",
        childClass: "Parent of Rohan, UKG",
        avatar: "👩‍💼",
        rating: 5,
        quote:
            "Safety was my biggest concern as a parent. Prakruti Kids exceeded all expectations. The CCTV, the trained staff, the child-safe environment — I can drop Rohan off and focus on work with complete peace of mind.",
        color: "#3A2A80",
        bg: "rgba(58, 42, 128, 0.05)",
    },
    {
        name: "Vikram Nair",
        childClass: "Parent of Kavya, Nursery",
        avatar: "👨",
        rating: 5,
        quote:
            "What sets Prakruti Kids apart is the genuine love the teachers have for children. Kavya's vocabulary and social skills have grown tremendously in just 6 months. Highly recommend!",
        color: "#7CC623",
        bg: "rgba(124, 198, 35, 0.05)",
    },
    {
        name: "Sunita Reddy",
        childClass: "Parent of Aarav, LKG",
        avatar: "👩‍🦱",
        rating: 5,
        quote:
            "The garden activities and outdoor learning are unique to Prakruti Kids. Aarav now knows the names of plants, insects, and birds! This school truly connects children with nature.",
        color: "#3A2A80",
        bg: "rgba(58, 42, 128, 0.05)",
    },
    {
        name: "Deepak & Pooja Mehta",
        childClass: "Parents of Ishaan, UKG",
        avatar: "👨‍👩‍👦",
        rating: 5,
        quote:
            "Ishaan used to be very shy. After joining Prakruti Kids, he's now performing in school plays and making friends easily. The drama and storytelling activities have transformed him!",
        color: "#7CC623",
        bg: "rgba(124, 198, 35, 0.05)",
    },
];

const trustBadges = [
    "🏆 Best Preschool 2024",
    "🌿 Eco-Certified Campus",
    "❤️ 500+ Happy Families",
    "⭐ 5-Star Parent Rating",
    "🎨 Award-Winning Curriculum",
    "🛡️ ISO Safety Certified",
    "📚 CBSE Affiliated",
    "🌱 Nature-Based Learning",
];

export default function TestimonialsSection() {
    return (
        <section
            className="relative py-24 overflow-hidden"
            style={{ background: "white" }}
        >
            {/* Background decorations */}
            <div
                className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ background: "radial-gradient(circle, #E0F7FA, transparent)" }}
            />
            <div
                className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl pointer-events-none"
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
                            background: "rgba(58, 42, 128, 0.08)",
                            color: "#3A2A80",
                            border: "1.5px solid rgba(58, 42, 128, 0.15)",
                            fontFamily: "Inter, sans-serif",
                        }}
                    >
                        💬 Parent Stories
                    </div>
                    <h2
                        className="text-4xl sm:text-5xl font-black mb-4"
                        style={{ fontFamily: "Nunito, sans-serif", color: "#3A2A80" }}
                    >
                        What Parents{" "}
                        <span style={{ color: "#7CC623" }}>Say About Us</span>
                    </h2>
                    <p
                        className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Don't just take our word for it — hear from the families who trust
                        us with their most precious little ones every day.
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="relative rounded-3xl p-6 border cursor-default"
                            style={{
                                background: t.bg,
                                borderColor: `${t.color}20`,
                                boxShadow: `0 8px 40px ${t.color}12`,
                            }}
                        >
                            {/* Quote Icon */}
                            <div
                                className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4"
                                style={{ background: `${t.color}15` }}
                            >
                                <Quote className="w-5 h-5" style={{ color: t.color }} strokeWidth={2} />
                            </div>

                            {/* Stars */}
                            <div className="flex gap-0.5 mb-4">
                                {[...Array(t.rating)].map((_, i) => (
                                    <span key={i} className="text-[#FFD700] text-lg">★</span>
                                ))}
                            </div>

                            {/* Quote */}
                            <p
                                className="text-gray-700 text-sm leading-relaxed mb-6 italic"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                "{t.quote}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 mt-auto">
                                <div
                                    className="w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                                    style={{ background: `${t.color}15` }}
                                >
                                    {t.avatar}
                                </div>
                                <div>
                                    <div
                                        className="text-sm font-bold"
                                        style={{ fontFamily: "Nunito, sans-serif", color: "#1a1a2e" }}
                                    >
                                        {t.name}
                                    </div>
                                    <div
                                        className="text-xs text-gray-500"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        {t.childClass}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Overall Rating */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-12 text-center"
                >
                    <div
                        className="inline-flex items-center gap-4 px-8 py-4 rounded-full"
                        style={{
                            background: "rgba(58, 42, 128, 0.05)",
                            border: "1.5px solid rgba(58, 42, 128, 0.1)",
                        }}
                    >
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="text-[#FFD700] text-2xl">★</span>
                            ))}
                        </div>
                        <div>
                            <span
                                className="text-3xl font-black"
                                style={{ fontFamily: "Nunito, sans-serif", color: "#3A2A80" }}
                            >
                                5.0
                            </span>
                            <span
                                className="text-sm text-gray-500 ml-2"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                from 200+ reviews
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scrolling Trust Badges */}
            <div className="mt-16 overflow-hidden">
                <div
                    className="flex gap-4 animate-[marquee_20s_linear_infinite]"
                    style={{ width: "max-content" }}
                >
                    {[...trustBadges, ...trustBadges].map((badge, i) => (
                        <div
                            key={i}
                            className="flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap"
                            style={{
                                background: i % 2 === 0
                                    ? "rgba(58, 42, 128, 0.08)"
                                    : "rgba(124, 198, 35, 0.1)",
                                color: i % 2 === 0 ? "#3A2A80" : "#5EA010",
                                border: `1.5px solid ${i % 2 === 0 ? "rgba(58, 42, 128, 0.15)" : "rgba(124, 198, 35, 0.2)"}`,
                                fontFamily: "Inter, sans-serif",
                            }}
                        >
                            {badge}
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Wave */}
            <div className="absolute top-0 left-0 right-0 wave-divider">
                <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path
                        d="M0,40 C240,0 480,60 720,30 C960,0 1200,50 1440,20 L1440,0 L0,0 Z"
                        fill="#E0F7FA"
                        opacity="0.5"
                    />
                </svg>
            </div>
        </section>
    );
}
