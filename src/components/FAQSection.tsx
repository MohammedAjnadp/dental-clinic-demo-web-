/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS } from "../data";
import { FAQItem } from "../types";
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from "lucide-react";

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>("faq-1"); // Expand first by default

  const categories = ["All", "General", "Treatments", "Insurance & Pricing", "Emergency"];

  const filteredFaqs = FAQS.filter((faq) => {
    if (activeCategory === "All") return true;
    return faq.category === activeCategory;
  });

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/40">
            Assurance Desk
          </span>
          <h2 className="text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-sans">
            Our directors answer your common queries about premium treatments, global insurance support, comfort anesthesia, and recovery timelines.
          </p>

          {/* Categories select tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`btn-faq-cat-${cat.toLowerCase().replace(/ /g, "-")}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setExpandedId(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 border ${
                  activeCategory === cat
                    ? "bg-slate-900 border-slate-900 text-white dark:bg-white dark:text-slate-900 dark:border-white shadow-xs"
                    : "bg-white border-slate-200 text-slate-500 hover:text-slate-800 dark:bg-slate-950 dark:border-slate-900 dark:text-slate-450 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq) => {
              const isExpanded = expandedId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-2xl border transition-all duration-300 bg-white dark:bg-slate-950 ${
                    isExpanded
                      ? "border-blue-500 shadow-md shadow-blue-500/5 dark:border-blue-500"
                      : "border-slate-200/60 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800"
                  }`}
                >
                  {/* Accordion Trigger */}
                  <button
                    id={`btn-faq-trigger-${faq.id}`}
                    onClick={() => toggleExpand(faq.id)}
                    className="w-full text-left p-6 md:p-8 flex items-start gap-4 justify-between"
                  >
                    <div className="flex gap-4 items-start">
                      <div className="p-2 bg-blue-500/5 dark:bg-blue-500/10 rounded-xl text-blue-600 shrink-0">
                        <HelpCircle className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400">
                          {faq.category}
                        </span>
                        <h3 className="text-base md:text-lg font-bold font-sans text-slate-900 dark:text-white">
                          {faq.question}
                        </h3>
                      </div>
                    </div>

                    <div className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-500 mt-1 shrink-0">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {/* Accordion Expandable Answer */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-8 md:px-8 md:pb-10 pl-16 pr-8 text-sm md:text-base font-sans text-slate-600 dark:text-slate-350 leading-relaxed border-t border-slate-50 dark:border-slate-900 pt-6">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
