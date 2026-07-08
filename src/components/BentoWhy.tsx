/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Award, ShieldAlert, BadgeCheck, Heart, FileText, Zap, Sparkles } from "lucide-react";

export default function BentoWhy() {
  return (
    <section id="why-choose-us" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/40">
            Aura Standards
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
            A Benchmark of Clinical Luxury
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
            We reject standard dentistry practices. From our advanced instrumentation to our sterile protocols, we have redesigned every touchpoint to offer unmatched safety and elegance.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[220px]">
          
          {/* Card 1: Experienced Dentists (Double height/large) */}
          <div className="lg:col-span-2 lg:row-span-2 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-8 flex flex-col justify-between relative overflow-hidden group hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 shadow-xs">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
            
            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-xs border border-slate-100 dark:border-slate-750">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest font-semibold">
                ivy league specialists
              </span>
              <h3 className="text-2xl md:text-3xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
                Harvard, UPenn & Columbia Clinicians
              </h3>
              <p className="text-slate-600 dark:text-slate-350 text-sm md:text-base font-sans leading-relaxed max-w-xl">
                Aura is founded on world-class education. Every specialist on our board holds post-graduate clinical degrees from elite institutions and averages 15+ years of complicated surgical and esthetic experience.
              </p>
            </div>

            <div className="flex gap-12 text-slate-450 dark:text-slate-500 text-xs font-mono border-t border-slate-200/60 dark:border-slate-800 pt-6 mt-6">
              <div>
                <span className="block text-xl font-bold text-slate-900 dark:text-white">100%</span>
                Ivy League Credentials
              </div>
              <div>
                <span className="block text-xl font-bold text-slate-900 dark:text-white">15+ Yrs</span>
                Average Clinical Practice
              </div>
              <div>
                <span className="block text-xl font-bold text-slate-900 dark:text-white">Swiss</span>
                Surgical Specialization
              </div>
            </div>
          </div>

          {/* Card 2: Modern Equipment (Single size) */}
          <div className="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-xs border border-slate-100 dark:border-slate-750">
              <Sparkles className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-1.5 mt-4">
              <h4 className="text-base font-bold text-slate-900 dark:text-white font-sans">
                Zeiss Micro-Dentistry
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                All micro-treatments are performed under clinical microscopes magnifying your anatomy up to 25x, preventing enamel damage.
              </p>
            </div>
          </div>

          {/* Card 3: Pain-Free Treatment (Single size) */}
          <div className="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-xs border border-slate-100 dark:border-slate-750">
              <Heart className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-1.5 mt-4">
              <h4 className="text-base font-bold text-slate-900 dark:text-white font-sans">
                Computerized Anesthesia
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                The Wand® computer system calculates real-time tissue pressure to deliver a completely needle-free, painless local anesthesia.
              </p>
            </div>
          </div>

          {/* Card 4: Transparent Pricing (Single size) */}
          <div className="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-xs border border-slate-100 dark:border-slate-750">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-1.5 mt-4">
              <h4 className="text-base font-bold text-slate-900 dark:text-white font-sans">
                Transparent Luxury Pricing
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                Get full detailed cost sheets beforehand. We support premium global insurance claims, handling all paperwork directly.
              </p>
            </div>
          </div>

          {/* Card 5: Emergency Response (Double wide / landscape) */}
          <div className="md:col-span-2 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-8 flex flex-col justify-between relative overflow-hidden group hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 shadow-xs">
            <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/1 transition-all duration-300"></div>
            
            <div className="flex justify-between items-start relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-xs border border-slate-100 dark:border-slate-750">
                <ShieldAlert className="w-6 h-6 text-red-500" />
              </div>
              <span className="text-[10px] font-mono bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                Priority Emergency
              </span>
            </div>

            <div className="space-y-2 relative z-10 mt-6">
              <h3 className="text-xl md:text-2xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
                24/7 Rapid-Response Dental Desk
              </h3>
              <p className="text-slate-600 dark:text-slate-350 text-sm font-sans leading-relaxed max-w-xl">
                Accidents require expert immediate clinical intervention. Aura reserves same-day specialist openings for acute trauma, structural chips, or intense dynamic nerve pain.
              </p>
            </div>
          </div>

          {/* Card 6: Sterilization Environment (Single size) */}
          <div className="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-xs border border-slate-100 dark:border-slate-750">
              <BadgeCheck className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="space-y-1.5 mt-4">
              <h4 className="text-base font-bold text-slate-900 dark:text-white font-sans">
                Class-B Sterile Environment
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                Hospital-grade autoclave sterilizers and daily clinical audits exceed federal compliance protocols, keeping you 100% safe.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
