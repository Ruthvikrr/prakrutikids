"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyUsSection from "@/components/WhyUsSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import EnrollModal from "@/components/EnrollModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main>
      <Navbar onEnrollClick={() => setIsModalOpen(true)} />
      <HeroSection onEnrollClick={() => setIsModalOpen(true)} />
      <WhyUsSection />
      <GallerySection />
      <TestimonialsSection />
      <Footer onEnrollClick={() => setIsModalOpen(true)} />
      <EnrollModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <FloatingWhatsApp />
    </main>
  );
}
