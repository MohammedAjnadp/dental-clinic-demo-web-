/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "../data";
import { Service } from "../types";
import { Sparkles, ArrowRight, ShieldCheck, Clock, Check, X, ShieldAlert, Award, FileText } from "lucide-react";
import * as LucideIcons from "lucide-react";

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Cosmetic", "Restorative", "Orthodontics", "Preventive", "Surgical"];

  const filteredServices = SERVICES.filter((s) => {
    if (activeCategory === "All") return true;
    return s.category === activeCategory;
  });

  const handleBookService = (id: string) => {
    setSelectedService(null);
    onSelectService(id);
    const bookSec = document.getElementById("book-appointment");
    if (bookSec) {
      bookSec.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Helper to dynamically render Lucide icons
  const renderIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
    }
    return <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
  };

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/40">
            Clinical Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
            Specialty Dental Treatments
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
            Explore our state-of-the-art procedures. From micro-guided implants to artistic cosmetic smile designs, we deliver excellence at every scale.
          </p>

          {/* Categories Tab Selector */}
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`btn-cat-${cat.toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                  activeCategory === cat
                    ? "bg-slate-900 border-slate-900 text-white dark:bg-white dark:text-slate-900 dark:border-white"
                    : "bg-white border-slate-200 text-slate-500 hover:text-slate-800 dark:bg-slate-950 dark:border-slate-900 dark:text-slate-450 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-900 p-6 flex flex-col justify-between transition-all duration-300 hover:border-slate-350 dark:hover:border-slate-800 shadow-xs hover:shadow-lg hover:shadow-slate-200/40 dark:hover:shadow-none min-h-[340px]"
              >
                <div className="space-y-4">
                  {/* Category Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-blue-500/5 dark:bg-blue-500/10 rounded-2xl border border-blue-500/5">
                      {renderIcon(service.iconName)}
                    </div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 rounded-md">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-900 flex justify-between items-center mt-6">
                  <div className="text-xs font-mono text-slate-400">
                    <span className="block text-[10px] uppercase text-slate-550">Investment</span>
                    <strong className="text-slate-800 dark:text-white text-xs">{service.costEstimate}</strong>
                  </div>

                  <button
                    id={`btn-srv-modal-${service.id}`}
                    onClick={() => setSelectedService(service)}
                    className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-600 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-blue-600 dark:hover:text-white transition-all group-hover:scale-105"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* DETAILED SERVICE MODAL */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedService(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4 }}
                className="bg-white dark:bg-slate-950 w-full max-w-3xl rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto"
              >
                {/* Header Image banner */}
                <div className="relative h-48 md:h-64 bg-slate-100 overflow-hidden">
                  <img
                    src={selectedService.imageUrl}
                    alt={selectedService.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent"></div>
                  
                  {/* Close button */}
                  <button
                    id="btn-close-srv-modal"
                    onClick={() => setSelectedService(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center transition-transform hover:rotate-90"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Title overlay */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
                      {selectedService.category} SPECIALTY
                    </span>
                    <h3 className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight mt-2.5">
                      {selectedService.name}
                    </h3>
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 md:p-8 space-y-6">
                  <p className="text-slate-600 dark:text-slate-300 font-sans text-sm md:text-base leading-relaxed">
                    {selectedService.fullDescription}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    
                    {/* Process steps */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                        The Clinical Process
                      </h4>
                      <div className="space-y-2">
                        {selectedService.processSteps.map((step, idx) => (
                          <div key={idx} className="flex gap-3 text-xs md:text-sm text-slate-600 dark:text-slate-350">
                            <span className="w-5.5 h-5.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-blue-600 dark:text-blue-400 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span className="pt-0.5">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Preserved benefits */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                        Aura Patient Benefits
                      </h4>
                      <div className="space-y-2">
                        {selectedService.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-600 dark:text-slate-350">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  <hr className="border-slate-100 dark:border-slate-900" />

                  {/* Metas & Booking CTA */}
                  <div className="flex flex-col sm:flex-row gap-6 justify-between items-center">
                    
                    <div className="flex gap-8 text-xs font-mono">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase">Est. Duration</span>
                        <strong className="text-slate-800 dark:text-white">{selectedService.duration}</strong>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase">Aura Price Range</span>
                        <strong className="text-slate-800 dark:text-white">{selectedService.costEstimate}</strong>
                      </div>
                    </div>

                    <button
                      id="btn-srv-modal-book"
                      onClick={() => handleBookService(selectedService.id)}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20"
                    >
                      Reserve Treatment Roadmap &rarr;
                    </button>
                  </div>
                </div>

              </motion.div>

            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
