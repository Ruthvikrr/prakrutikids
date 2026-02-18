"use client";

import { motion } from "framer-motion";

export default function FloatingWhatsApp() {
    const handleClick = () => {
        const message = encodeURIComponent(
            "Hello! I'm interested in enrolling my child at Prakruti Kids. Could you please share more details about admissions?"
        );
        window.open(`https://wa.me/919876543210?text=${message}`, "_blank");
    };

    return (
        <motion.button
            onClick={handleClick}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, type: "spring", stiffness: 300 }}
            whileHover={{ scale: 1.15, y: -4 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl shadow-2xl"
            style={{
                background: "#25D366",
                boxShadow: "0 8px 30px rgba(37, 211, 102, 0.5)",
            }}
            aria-label="Chat on WhatsApp"
            title="Chat with us on WhatsApp"
        >
            {/* Pulse ring */}
            <span
                className="absolute inset-0 rounded-full animate-ping opacity-30"
                style={{ background: "#25D366" }}
            />
            💬
        </motion.button>
    );
}
