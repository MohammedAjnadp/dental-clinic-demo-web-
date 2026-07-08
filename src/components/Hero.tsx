/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Phone, Star, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { CLINIC_STATS } from "../data";

export default function Hero() {
  const [headlineIndex, setHeadlineIndex] = useState<number>(0);
  const headlines = ["Aesthetic Perfection", "Surgical Precision", "Bespoke Comfort", "Luminous Smiles"];

  // Cycle headlines
  useEffect(() => {
    const timer = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      
      {/* Background visual glowing spot */}
      <div className="absolute top-0 right-0 -mr-48 -mt-48 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute left-0 bottom-0 -ml-48 -mb-48 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Headline Column (Left 7) */}
          <div className="lg:col-span-7 space-y-8 text-left relative z-10">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Luxury Dentistry Refined
            </div>

            {/* Title with cycler */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              Crafting Your <br className="hidden sm:block" />
              <div className="h-[75px] md:h-[90px] relative overflow-hidden mt-1 text-blue-600 dark:text-blue-400">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={headlineIndex}
                    initial={{ y: 35, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -35, opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="absolute inset-x-0"
                  >
                    {headlines[headlineIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </h1>

            {/* Desc */}
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-sans max-w-xl leading-relaxed">
              Welcome to Aura. We unite state-of-the-art Swiss dental surgery with a luxurious, pain-free environment, delivering breathtaking, long-lasting natural smiles.
            </p>

            {/* Primary / Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                id="btn-hero-book"
                href="#book-appointment"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector("#book-appointment");
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:scale-[1.01]"
              >
                <Calendar className="w-4.5 h-4.5" /> Book Consultation
              </a>
              <a
                id="btn-hero-call"
                href="tel:+12125550190"
                className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200/60 dark:bg-slate-900 dark:hover:bg-slate-850 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all duration-300"
              >
                <Phone className="w-4.5 h-4.5" /> Call Concierge
              </a>
            </div>

            {/* Quick Floating trust metric */}
            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-8 border-t border-slate-100 dark:border-slate-900 max-w-lg text-slate-500 dark:text-slate-400 text-xs font-mono">
              <span className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-white">
                <Star className="w-4.5 h-4.5 text-amber-500 fill-amber-500" /> 4.9 Google Rating
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-500" /> Certified Swiss Veneers
              </span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-4.5 h-4.5 text-red-500" /> Fully Sedation Assisted
              </span>
            </div>

          </div>

          {/* Graphic Column (Right 5) */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Picture Wrapper */}
            <div className="relative w-full max-w-[440px] h-[520px] mx-auto rounded-3xl overflow-hidden shadow-2xl border border-slate-150 dark:border-slate-850 group bg-slate-100 dark:bg-slate-900">
              
              {/* Healthy Smile Image */}
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"
                alt="Aura Luxury Dental Clinic Interior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

              {/* Floating trust card 1: Google Rating (Top Left) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: -15 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="absolute top-6 left-6 p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3.5 max-w-[190px]"
              >
                <div className="w-9 h-9 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                  <Star className="w-4.5 h-4.5 text-blue-600 fill-blue-600" />
                </div>
                <div>
                  <strong className="block text-slate-900 dark:text-white text-xs font-bold font-sans">
                    4.9 Elite Rating
                  </strong>
                  <span className="text-[10px] font-mono text-slate-500">2.4k+ VIP Reviews</span>
                </div>
              </motion.div>

              {/* Floating trust card 2: Clinical Experience (Bottom Right) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.4 }}
                className="absolute bottom-6 right-6 p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3.5 max-w-[190px]"
              >
                <div className="w-9 h-9 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4.5 h-4.5" />
                </div>
                <div>
                  <strong className="block text-slate-900 dark:text-white text-xs font-bold font-sans">
                    99.8% Success
                  </strong>
                  <span className="text-[10px] font-mono text-slate-500">Implant & Restoration</span>
                </div>
              </motion.div>

              {/* Overlay textual tag */}
              <div className="absolute bottom-6 left-6 text-white font-sans max-w-xs space-y-1">
                <span className="text-[9px] font-mono font-bold tracking-widest text-slate-400 block uppercase">
                  Aura Studio NYC
                </span>
                <p className="text-sm font-semibold tracking-tight text-white">
                  Fifth Avenue Clinical Office
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Counter Statistics strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 mt-16 border-t border-slate-100 dark:border-slate-900">
          {CLINIC_STATS.map((stat) => (
            <div key={stat.id} className="space-y-1.5 text-center md:text-left">
              <span className="block text-3xl md:text-4xl font-sans font-extrabold text-slate-900 dark:text-white font-mono tracking-tight text-blue-600 dark:text-blue-400">
                {stat.value}
              </span>
              <h3 className="text-sm font-bold text-slate-850 dark:text-slate-200 font-sans">
                {stat.label}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-450 font-sans leading-normal">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
