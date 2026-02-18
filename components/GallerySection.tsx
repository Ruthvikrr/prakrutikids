"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryImages = [
    {
        src: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80",
        alt: "Kids painting and doing art activities",
        caption: "Art & Creativity 🎨",
        rotate: "-2deg",
        height: "h-52",
    },
    {
        src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&q=80",
        alt: "Children playing outdoors in nature",
        caption: "Nature Play 🌿",
        rotate: "1.5deg",
        height: "h-64",
    },
    {
        src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80",
        alt: "Teacher reading to children",
        caption: "Story Time 📚",
        rotate: "-1deg",
        height: "h-48",
    },
    {
        src: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400&q=80",
        alt: "Kids doing science experiments",
        caption: "Science Fun 🔬",
        rotate: "2deg",
        height: "h-60",
    },
    {
        src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80",
        alt: "Children dancing and music class",
        caption: "Music & Dance 🎵",
        rotate: "-1.5deg",
        height: "h-56",
    },
    {
        src: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&q=80",
        alt: "Kids playing with building blocks",
        caption: "Building Blocks 🏗️",
        rotate: "1deg",
        height: "h-44",
    },
    {
        src: "https://images.unsplash.com/photo-1571210862729-78a52d3779a2?w=400&q=80",
        alt: "Children gardening and planting",
        caption: "Garden Time 🌱",
        rotate: "-2.5deg",
        height: "h-60",
    },
    {
        src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&q=80",
        alt: "Kids in classroom learning",
        caption: "Learning Together 📖",
        rotate: "1.5deg",
        height: "h-52",
    },
];

export default function GallerySection() {
    return (
        <section
            id="gallery"
            className="relative py-24 overflow-hidden"
            style={{ background: "linear-gradient(180deg, #f0fdf4 0%, #E0F7FA 100%)" }}
        >
            {/* Background decorations */}
            <div
                className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-30 blur-3xl pointer-events-none"
                style={{ background: "radial-gradient(circle, #7CC623, transparent)" }}
            />
            <div
                className="absolute bottom-20 left-10 w-80 h-80 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ background: "radial-gradient(circle, #3A2A80, transparent)" }}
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
                        📸 Life at Prakruti Kids
                    </div>
                    <h2
                        className="text-4xl sm:text-5xl font-black mb-4"
                        style={{ fontFamily: "Nunito, sans-serif", color: "#3A2A80" }}
                    >
                        Moments of{" "}
                        <span style={{ color: "#7CC623" }}>Pure Joy</span>
                    </h2>
                    <p
                        className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Every day is an adventure at Prakruti Kids. Peek into our world of
                        laughter, learning, and endless discovery.
                    </p>
                </motion.div>

                {/* Masonry Gallery */}
                <div className="masonry-grid">
                    {galleryImages.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40, rotate: 0 }}
                            whileInView={{ opacity: 1, y: 0, rotate: image.rotate }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.08 }}
                            whileHover={{
                                scale: 1.05,
                                rotate: "0deg",
                                zIndex: 10,
                                transition: { duration: 0.3 },
                            }}
                            className="masonry-item polaroid rounded-2xl cursor-pointer"
                            style={{ rotate: image.rotate }}
                        >
                            <div className={`relative w-full ${image.height} rounded-xl overflow-hidden`}>
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                />
                            </div>
                            <p
                                className="text-center text-xs font-bold mt-3 text-gray-600"
                                style={{ fontFamily: "Nunito, sans-serif" }}
                            >
                                {image.caption}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* View More Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-center mt-16"
                >
                    <motion.button
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 rounded-full font-bold text-lg border-2 transition-all duration-200"
                        style={{
                            fontFamily: "Nunito, sans-serif",
                            color: "#3A2A80",
                            borderColor: "#3A2A80",
                            background: "rgba(58, 42, 128, 0.05)",
                        }}
                    >
                        View Full Gallery 📸
                    </motion.button>
                </motion.div>
            </div>

            {/* Top Wave */}
            <div className="absolute top-0 left-0 right-0 wave-divider">
                <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path
                        d="M0,0 C360,60 720,0 1080,40 C1260,60 1380,20 1440,0 L1440,0 L0,0 Z"
                        fill="white"
                    />
                </svg>
            </div>
        </section>
    );
}
