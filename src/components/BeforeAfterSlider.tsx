/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowLeftRight } from "lucide-react";

interface Preset {
  id: string;
  name: string;
  beforeFilter: string;
  afterFilter: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

const PRESETS: Preset[] = [
  {
    id: "whitening",
    name: "Luxury Whitening",
    beforeFilter: "sepia(0.6) saturate(1.4) brightness(0.85) contrast(1.1)",
    afterFilter: "brightness(1.15) contrast(1.05) saturate(0.9)",
    title: "Enamel Whitening",
    subtitle: "Philips Zoom! Brightness Upgrade",
    imageUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "makeover",
    name: "Smile Makeover",
    beforeFilter: "grayscale(0.7) brightness(0.9)",
    afterFilter: "contrast(1.1) brightness(1.05)",
    title: "Porcelain Veneers",
    subtitle: "Hand-crafted Swiss Artistry",
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800"
  }
];

export default function BeforeAfterSlider() {
  const [activePreset, setActivePreset] = useState<Preset>(PRESETS[0]);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // 0 to 100
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Handle slide interaction
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  // Attach global mouseup to stop dragging
  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <section id="transformations" className="py-24 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3..5 h-3.5" /> Clinical Excellence
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight mb-4">
            Patient Transformations
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
            Slide the controller left or right to see our real clinical smile design outcomes. Hand-crafted precision for natural aesthetics.
          </p>

          {/* Preset Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                id={`btn-preset-${preset.id}`}
                onClick={() => {
                  setActivePreset(preset);
                  setSliderPosition(50);
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 shadow-xs border ${
                  activePreset.id === preset.id
                    ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white scale-105"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 dark:bg-slate-850 dark:text-slate-300 dark:border-slate-800"
                }`}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        {/* Slider Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Comparison Slider */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              id="before-after-container"
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onTouchStart={() => setIsDragging(true)}
              className="relative w-full max-w-[600px] h-[450px] rounded-2xl overflow-hidden shadow-2xl cursor-ew-resize border border-slate-200/60 dark:border-slate-800 select-none bg-slate-200 dark:bg-slate-800"
            >
              {/* After Image (Right / Base) */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={activePreset.imageUrl}
                  alt={`${activePreset.title} After`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  style={{ filter: activePreset.afterFilter }}
                />
                <span className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-md font-mono tracking-wider">
                  AFTER (AURA STUDIO)
                </span>
              </div>

              {/* Before Image (Left / Clip) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                {/* We maintain a fixed width image inside a clipped div */}
                <div className="absolute inset-0 w-[600px] h-[450px]">
                  <img
                    src={activePreset.imageUrl}
                    alt={`${activePreset.title} Before`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    style={{ filter: activePreset.beforeFilter }}
                  />
                </div>
                <span className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-md font-mono tracking-wider whitespace-nowrap">
                  BEFORE CLINIC
                </span>
              </div>

              {/* Slider Handle Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white/90 cursor-ew-resize shadow-[0_0_15px_rgba(0,0,0,0.3)]"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Center Handle Knob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 shadow-xl border-2 border-blue-500 flex items-center justify-center transition-transform hover:scale-110">
                  <ArrowLeftRight className="w-4 h-4 text-slate-800 dark:text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-blue-500 font-semibold tracking-wider uppercase">
                {activePreset.subtitle}
              </span>
              <h3 className="text-3xl font-sans font-bold text-slate-900 dark:text-white">
                {activePreset.title}
              </h3>
            </div>

            <p className="text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
              Our clinical objective is natural luminescence. We do not design cookie-cutter crowns. Instead, each tooth undergoes volumetric analysis to fit your facial frame, complexion, and bone structure perfectly.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-850/60 border border-slate-100 dark:border-slate-800 shadow-xs">
                <span className="block text-2xl font-bold text-slate-900 dark:text-white font-mono">
                  100%
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                  Biocompatible Porcelain
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-slate-850/60 border border-slate-100 dark:border-slate-800 shadow-xs">
                <span className="block text-2xl font-bold text-slate-900 dark:text-white font-mono">
                  &lt; 15μm
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                  Margin Precision Fit
                </span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="#book-appointment"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group"
              >
                Schedule Your Smile Design Consult
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  &rarr;
                </motion.span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
