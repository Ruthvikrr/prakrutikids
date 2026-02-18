"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Phone, MessageCircle, CheckCircle } from "lucide-react";

interface EnrollModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function EnrollModal({ isOpen, onClose }: EnrollModalProps) {
    const [formData, setFormData] = useState({
        parentName: "",
        childName: "",
        childAge: "",
        phone: "",
        email: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setLoading(false);
        setSubmitted(true);
    };

    const handleWhatsApp = () => {
        const message = encodeURIComponent(
            `Hello! I'm interested in enrolling my child at Prakruti Kids. My name is ${formData.parentName || "a parent"} and my child's name is ${formData.childName || "my child"}.`
        );
        window.open(`https://wa.me/919876543210?text=${message}`, "_blank");
    };

    const handleClose = () => {
        setSubmitted(false);
        setFormData({ parentName: "", childName: "", childAge: "", phone: "", email: "", message: "" });
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 40 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <div
                            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
                            style={{ background: "white" }}
                        >
                            {/* Header */}
                            <div
                                className="relative p-8 pb-6 rounded-t-3xl"
                                style={{
                                    background: "linear-gradient(135deg, #3A2A80 0%, #5040A0 100%)",
                                }}
                            >
                                {/* Decorative circles */}
                                <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20"
                                    style={{ background: "radial-gradient(circle, #7CC623, transparent)", transform: "translate(30%, -30%)" }} />
                                <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-15"
                                    style={{ background: "radial-gradient(circle, #FFD700, transparent)", transform: "translate(-30%, 30%)" }} />

                                <button
                                    onClick={handleClose}
                                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                                >
                                    <X className="w-4 h-4 text-white" strokeWidth={2.5} />
                                </button>

                                <div className="relative">
                                    <div className="text-3xl mb-2">🌱</div>
                                    <h2
                                        className="text-2xl font-black text-white mb-1"
                                        style={{ fontFamily: "Nunito, sans-serif" }}
                                    >
                                        Enroll Your Child
                                    </h2>
                                    <p className="text-white/80 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
                                        Begin their journey of joy and discovery at Prakruti Kids
                                    </p>
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-8">
                                <AnimatePresence mode="wait">
                                    {submitted ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-8"
                                        >
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                                                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                                                style={{ background: "rgba(124, 198, 35, 0.12)" }}
                                            >
                                                <CheckCircle className="w-10 h-10 text-[#7CC623]" strokeWidth={2} />
                                            </motion.div>
                                            <h3
                                                className="text-2xl font-black text-[#3A2A80] mb-2"
                                                style={{ fontFamily: "Nunito, sans-serif" }}
                                            >
                                                Yay! We Got It! 🎉
                                            </h3>
                                            <p className="text-gray-600 mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
                                                Thank you for your interest! Our admissions team will contact you within 24 hours.
                                            </p>
                                            <motion.button
                                                onClick={handleWhatsApp}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="flex items-center gap-2 mx-auto px-6 py-3 rounded-full text-white font-bold"
                                                style={{ background: "#25D366", fontFamily: "Nunito, sans-serif" }}
                                            >
                                                <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
                                                Chat on WhatsApp
                                            </motion.button>
                                        </motion.div>
                                    ) : (
                                        <motion.form
                                            key="form"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            onSubmit={handleSubmit}
                                            className="space-y-4"
                                        >
                                            {/* WhatsApp Quick Option */}
                                            <motion.button
                                                type="button"
                                                onClick={handleWhatsApp}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl text-white font-bold mb-2"
                                                style={{ background: "#25D366", fontFamily: "Nunito, sans-serif" }}
                                            >
                                                <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
                                                Quick Enquiry via WhatsApp
                                            </motion.button>

                                            <div className="flex items-center gap-3 my-4">
                                                <div className="flex-1 h-px bg-gray-200" />
                                                <span className="text-xs text-gray-400 font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
                                                    or fill the form
                                                </span>
                                                <div className="flex-1 h-px bg-gray-200" />
                                            </div>

                                            {/* Form Fields */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-semibold text-gray-600 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                                                        Parent Name *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="parentName"
                                                        value={formData.parentName}
                                                        onChange={handleChange}
                                                        required
                                                        placeholder="Your name"
                                                        className="w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-all duration-200 focus:ring-2"
                                                        style={{
                                                            borderColor: "rgba(58, 42, 128, 0.2)",
                                                            fontFamily: "Inter, sans-serif",
                                                        }}
                                                        onFocus={(e) => {
                                                            e.target.style.borderColor = "#3A2A80";
                                                            e.target.style.boxShadow = "0 0 0 3px rgba(58, 42, 128, 0.1)";
                                                        }}
                                                        onBlur={(e) => {
                                                            e.target.style.borderColor = "rgba(58, 42, 128, 0.2)";
                                                            e.target.style.boxShadow = "none";
                                                        }}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-semibold text-gray-600 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                                                        Child's Name *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="childName"
                                                        value={formData.childName}
                                                        onChange={handleChange}
                                                        required
                                                        placeholder="Child's name"
                                                        className="w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-all duration-200"
                                                        style={{
                                                            borderColor: "rgba(58, 42, 128, 0.2)",
                                                            fontFamily: "Inter, sans-serif",
                                                        }}
                                                        onFocus={(e) => {
                                                            e.target.style.borderColor = "#3A2A80";
                                                            e.target.style.boxShadow = "0 0 0 3px rgba(58, 42, 128, 0.1)";
                                                        }}
                                                        onBlur={(e) => {
                                                            e.target.style.borderColor = "rgba(58, 42, 128, 0.2)";
                                                            e.target.style.boxShadow = "none";
                                                        }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-semibold text-gray-600 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                                                        Child's Age *
                                                    </label>
                                                    <select
                                                        name="childAge"
                                                        value={formData.childAge}
                                                        onChange={handleChange}
                                                        required
                                                        className="w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-all duration-200 bg-white"
                                                        style={{
                                                            borderColor: "rgba(58, 42, 128, 0.2)",
                                                            fontFamily: "Inter, sans-serif",
                                                        }}
                                                        onFocus={(e) => {
                                                            e.target.style.borderColor = "#3A2A80";
                                                            e.target.style.boxShadow = "0 0 0 3px rgba(58, 42, 128, 0.1)";
                                                        }}
                                                        onBlur={(e) => {
                                                            e.target.style.borderColor = "rgba(58, 42, 128, 0.2)";
                                                            e.target.style.boxShadow = "none";
                                                        }}
                                                    >
                                                        <option value="">Select age</option>
                                                        <option value="2">2 years</option>
                                                        <option value="3">3 years</option>
                                                        <option value="4">4 years</option>
                                                        <option value="5">5 years</option>
                                                        <option value="6">6 years</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-semibold text-gray-600 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                                                        Phone Number *
                                                    </label>
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleChange}
                                                        required
                                                        placeholder="+91 98765 43210"
                                                        className="w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-all duration-200"
                                                        style={{
                                                            borderColor: "rgba(58, 42, 128, 0.2)",
                                                            fontFamily: "Inter, sans-serif",
                                                        }}
                                                        onFocus={(e) => {
                                                            e.target.style.borderColor = "#3A2A80";
                                                            e.target.style.boxShadow = "0 0 0 3px rgba(58, 42, 128, 0.1)";
                                                        }}
                                                        onBlur={(e) => {
                                                            e.target.style.borderColor = "rgba(58, 42, 128, 0.2)";
                                                            e.target.style.boxShadow = "none";
                                                        }}
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-semibold text-gray-600 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                                                    Email Address
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="your@email.com"
                                                    className="w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-all duration-200"
                                                    style={{
                                                        borderColor: "rgba(58, 42, 128, 0.2)",
                                                        fontFamily: "Inter, sans-serif",
                                                    }}
                                                    onFocus={(e) => {
                                                        e.target.style.borderColor = "#3A2A80";
                                                        e.target.style.boxShadow = "0 0 0 3px rgba(58, 42, 128, 0.1)";
                                                    }}
                                                    onBlur={(e) => {
                                                        e.target.style.borderColor = "rgba(58, 42, 128, 0.2)";
                                                        e.target.style.boxShadow = "none";
                                                    }}
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-semibold text-gray-600 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                                                    Message (Optional)
                                                </label>
                                                <textarea
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    rows={3}
                                                    placeholder="Any specific questions or requirements..."
                                                    className="w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-all duration-200 resize-none"
                                                    style={{
                                                        borderColor: "rgba(58, 42, 128, 0.2)",
                                                        fontFamily: "Inter, sans-serif",
                                                    }}
                                                    onFocus={(e) => {
                                                        e.target.style.borderColor = "#3A2A80";
                                                        e.target.style.boxShadow = "0 0 0 3px rgba(58, 42, 128, 0.1)";
                                                    }}
                                                    onBlur={(e) => {
                                                        e.target.style.borderColor = "rgba(58, 42, 128, 0.2)";
                                                        e.target.style.boxShadow = "none";
                                                    }}
                                                />
                                            </div>

                                            <motion.button
                                                type="submit"
                                                disabled={loading}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-bold text-base transition-all duration-200"
                                                style={{
                                                    fontFamily: "Nunito, sans-serif",
                                                    background: loading
                                                        ? "rgba(124, 198, 35, 0.6)"
                                                        : "linear-gradient(135deg, #7CC623 0%, #96D63D 100%)",
                                                    boxShadow: "0 8px 30px rgba(124, 198, 35, 0.3)",
                                                }}
                                            >
                                                {loading ? (
                                                    <>
                                                        <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                                        Submitting...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send className="w-5 h-5" strokeWidth={2.5} />
                                                        Submit Enquiry 🌱
                                                    </>
                                                )}
                                            </motion.button>

                                            <p className="text-center text-xs text-gray-400" style={{ fontFamily: "Inter, sans-serif" }}>
                                                We'll respond within 24 hours. No spam, ever. 🌿
                                            </p>
                                        </motion.form>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
