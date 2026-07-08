/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, HeartHandshake, Eye, ShieldCheck, Microscope } from "lucide-react";

interface JourneyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  icon: React.ReactNode;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Bespoke Consultation",
    subtitle: "Co-Design Your Smile",
    description: "We capture high-definition, multi-angle clinical portraiture and discuss your ultimate smile goals.",
    detail: "Rather than looking at abstract charts, we use Digital Smile Design (DSD) to overlay beautiful, customized mockups on your real photos. You preview your new teeth shape, shade, and alignment before any treatment begins.",
    icon: <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
  },
  {
    number: "02",
    title: "3D Micro-Diagnosis",
    subtitle: "Uncompromising Medical Mapping",
    description: "Ultra-low emission Cone Beam CT scans chart your bone density, tooth roots, and neural pathways in 3D.",
    detail: "With sub-millimeter precision, our clinical specialists analyze dental architecture under Zeiss surgical microscopes. This ensures we spot micro-fractures or structural bone requirements that normal X-rays miss entirely.",
    icon: <Microscope className="w-5 h-5 text-blue-600 dark:text-blue-400" />
  },
  {
    number: "03",
    title: "Pain-Free Therapy",
    subtitle: "High-Tech Treatment",
    description: "We perform micro-guided dental surgeries and treatments utilizing computerized local anesthesia.",
    detail: "We use specialized CAD/CAM computer guides to place implants or veneers with micron-level precision. Standard dental needles are replaced with computerized flow control, guaranteeing 100% comfort and minimal tissue disruption.",
    icon: <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
  },
  {
    number: "04",
    title: "Accelerated Recovery",
    subtitle: "Continuous Health Care",
    description: "Our biological healing protocols and remote monitoring app secure long-lasting results.",
    detail: "We apply advanced bio-inductive cellular therapy to double bone and gum healing rates. Our custom mobile monitoring app enables virtual weekly check-ins with your clinical team, cutting down physical clinic visits by 60%.",
    icon: <HeartHandshake className="w-5 h-5 text-blue-600 dark:text-blue-400" />
  }
];

export default function JourneyTimeline() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="journey" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/40">
            Aura Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
            The Patient Journey
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
            How we combine high-end technology with bespoke luxury care to guide you from consultation to a perfect recovery.
          </p>
        </div>

        {/* Dynamic Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Timeline Nav Left Side */}
          <div className="lg:col-span-5 space-y-4">
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={idx}
                  id={`journey-step-${idx}`}
                  onClick={() => setActiveStep(idx)}
                  className={`group relative text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-slate-55 dark:bg-slate-900/80 border-blue-500 shadow-md shadow-blue-500/5 scale-[1.02]"
                      : "bg-white border-slate-100 dark:bg-slate-950 dark:border-slate-900 hover:border-slate-250 dark:hover:border-slate-800"
                  }`}
                >
                  <div className="flex gap-4 items-start">
                    {/* Circle step number indicator */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-mono text-xs font-bold transition-all duration-300 ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "bg-slate-50 text-slate-400 dark:bg-slate-900 dark:text-slate-500 group-hover:bg-slate-100"
                      }`}
                    >
                      {step.number}
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3
                          className={`text-lg font-bold font-sans transition-colors duration-300 ${
                            isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-900 dark:text-white"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <div className={`transition-all duration-300 ${isActive ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
                          {step.icon}
                        </div>
                      </div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {step.subtitle}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-450 mt-1 line-clamp-2">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Left highlight active bar */}
                  {isActive && (
                    <motion.div
                      layoutId="timeline-indicator"
                      className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-blue-600 rounded-r-lg"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Timeline Visual Display Panel Right Side */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 p-8 md:p-12 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-xs flex flex-col justify-between min-h-[460px]">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono text-blue-600 dark:text-blue-400 font-bold bg-blue-500/5 px-3 py-1.5 rounded-md border border-blue-500/10">
                  STAGE {JOURNEY_STEPS[activeStep].number}
                </span>
                <span className="text-xs font-sans text-slate-400 dark:text-slate-500">
                  Aura Digital Protocol
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {JOURNEY_STEPS[activeStep].title}
                </h3>
                <p className="text-sm font-mono text-slate-500 uppercase tracking-widest">
                  {JOURNEY_STEPS[activeStep].subtitle}
                </p>
              </div>

              <hr className="border-slate-200/60 dark:border-slate-800" />

              <div className="space-y-4">
                <p className="text-base text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                  {JOURNEY_STEPS[activeStep].description}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-sans leading-relaxed bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-900">
                  {JOURNEY_STEPS[activeStep].detail}
                </p>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-6 items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-500">
              <span className="flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-blue-500" /> Fully transparent medical fees
              </span>
              <span>
                Avg. Stage Time: <strong className="text-slate-700 dark:text-slate-300">Fast & Comfort Guided</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
