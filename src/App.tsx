/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BentoWhy from "./components/BentoWhy";
import ToothAnatomy from "./components/ToothAnatomy";
import Services from "./components/Services";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import JourneyTimeline from "./components/JourneyTimeline";
import TreatmentQuiz from "./components/TreatmentQuiz";
import DoctorsSection from "./components/DoctorsSection";
import AppointmentForm from "./components/AppointmentForm";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { Calendar, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>("");
  const [showFloatingBtn, setShowFloatingBtn] = useState<boolean>(false);

  // Monitor scroll for floating action button
  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past hero but hide when near bottom/booking form
      const bookForm = document.getElementById("book-appointment");
      const hero = document.getElementById("hero");
      
      if (!hero) return;

      const heroHeight = hero.getBoundingClientRect().height;
      const scrollY = window.scrollY;

      if (scrollY > heroHeight - 100) {
        if (bookForm) {
          const bookRect = bookForm.getBoundingClientRect();
          // Hide when booking form is visible in viewport
          const isBookVisible = bookRect.top < window.innerHeight && bookRect.bottom > 0;
          setShowFloatingBtn(!isBookVisible);
        } else {
          setShowFloatingBtn(true);
        }
      } else {
        setShowFloatingBtn(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToBooking = () => {
    const target = document.querySelector("#book-appointment");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 antialiased selection:bg-blue-600/20 selection:text-blue-500">
      
      {/* 800ms Preloader */}
      <Preloader />

      {/* Sticky Glass Navbar */}
      <Navbar />

      {/* Core Pages */}
      <main>
        {/* Hero Entry & Stats */}
        <Hero />

        {/* Bento Grid (Why Aura) */}
        <BentoWhy />

        {/* Interactive SVG Tooth Anatomy */}
        <ToothAnatomy />

        {/* Services & Modal Roadmap */}
        <Services onSelectService={setSelectedServiceId} />

        {/* Patient Before/After Slider */}
        <BeforeAfterSlider />

        {/* Treatment Timeline Journey */}
        <JourneyTimeline />

        {/* dynamic Treatment Finder Quiz */}
        <TreatmentQuiz onSelectRecommendedService={setSelectedServiceId} />

        {/* Clinical Directors Profiles */}
        <DoctorsSection onSelectDoctor={setSelectedDoctorId} />

        {/* Multi-mode Booking Scheduler & Patient Portal Dashboard */}
        <AppointmentForm
          selectedServiceId={selectedServiceId}
          setSelectedServiceId={setSelectedServiceId}
          selectedDoctorId={selectedDoctorId}
          setSelectedDoctorId={setSelectedDoctorId}
        />

        {/* Collapsible FAQ Accordions */}
        <FAQSection />

        {/* Contacts & Interactive coordinates mock radar */}
        <ContactSection />
      </main>

      {/* Minimal Luxury Footer */}
      <Footer />

      {/* FLOATING ACTION SCHEDULER BUBBLE */}
      <AnimatePresence>
        {showFloatingBtn && (
          <motion.button
            key="floating-book-fab"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 30 }}
            onClick={scrollToBooking}
            className="fixed bottom-6 right-6 z-30 px-5 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-bold uppercase tracking-wider shadow-xl shadow-blue-500/20 flex items-center gap-2.5 transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <div className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <Calendar className="w-4 h-4" />
            <span>Book appointment</span>
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
