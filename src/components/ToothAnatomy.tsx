/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Sparkles, Activity, CheckCircle2 } from "lucide-react";

interface ToothLayer {
  id: string;
  name: string;
  latinName: string;
  description: string;
  clinicRole: string;
  icon: React.ReactNode;
  color: string;
}

const TOOTH_LAYERS: ToothLayer[] = [
  {
    id: "enamel",
    name: "Enamel Shield",
    latinName: "Substantia Adamantina",
    description: "The hardest substance in the human body, made of 96% mineral crystals. Protects the tooth structure from acidic diets, thermal shocks, and grinding forces.",
    clinicRole: "Preserved via our state-of-the-art Guided Biofilm Therapy (GBT) which polishes away plaque without abrasive scraping.",
    icon: <Sparkles className="w-5 h-5 text-amber-500" />,
    color: "#E2E8F0"
  },
  {
    id: "dentin",
    name: "Living Dentin Core",
    latinName: "Substantia Eburnea",
    description: "A softer, elastic, bone-like layer containing micro-tubules. Transmits thermal signals to the pulp when enamel is eroded, giving rise to sensitivity.",
    clinicRole: "We seal compromised dentin using Swiss bio-emissive composite materials that mimic natural tooth resilience.",
    icon: <ShieldAlert className="w-5 h-5 text-yellow-500" />,
    color: "#FEF08A"
  },
  {
    id: "pulp",
    name: "Nerve & Blood Pulp",
    latinName: "Pulpa Dentis",
    description: "The vital core housing blood vessels, nerves, and connective tissues. Responsible for tooth development, hydration, and defense mechanisms.",
    clinicRole: "When infected, we save the tooth with Zeiss Micro-Endodontics, cleaning and sealing canals with microscopic accuracy.",
    icon: <Activity className="w-5 h-5 text-red-500" />,
    color: "#FECACA"
  },
  {
    id: "root",
    name: "Bone & Cementum Foundation",
    latinName: "Substantia Ossea",
    description: "Roots anchored deeply into the alveolar jaw bone. Lined with cementum and periodontal ligaments that cushion mechanical chewing forces.",
    clinicRole: "For missing roots, we offer Nobel Biocare® Swiss titanium implants that fully integrate with the jaw bone via osseointegration.",
    icon: <CheckCircle2 className="w-5 h-5 text-blue-500" />,
    color: "#BFDBFE"
  }
];

export default function ToothAnatomy() {
  const [selectedLayer, setSelectedLayer] = useState<ToothLayer>(TOOTH_LAYERS[0]);

  return (
    <section id="anatomy" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/40">
            Interactive Dental Education
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
            Tooth Anatomy & Preservation
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
            Click on the colored nodes or list below to reveal the bio-layers of a tooth and how our advanced clinical treatments protect them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Interactive SVG Diagram Column */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative bg-slate-50 dark:bg-slate-900/20 p-8 rounded-3xl border border-slate-100 dark:border-slate-900">
            
            {/* SVG Tooth Model */}
            <svg
              viewBox="0 0 300 400"
              className="w-full max-w-[320px] h-auto drop-shadow-2xl"
              style={{ overflow: "visible" }}
            >
              {/* Alveolar Bone (Background) */}
              <path
                d="M 10 320 Q 150 290 290 320 L 290 400 L 10 400 Z"
                fill="currentColor"
                className="text-slate-200 dark:text-slate-800 transition-colors"
                opacity="0.5"
              />

              {/* Tooth Root Bone Anchoring Lines */}
              <path
                d="M 60 220 Q 55 350 100 350 Q 120 350 120 280 Q 140 350 170 350 Q 220 350 200 220"
                fill="none"
                stroke="currentColor"
                className="text-blue-200 dark:text-blue-900"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0.6"
              />

              {/* OUTMOST ENAMEL LAYER */}
              <motion.path
                d="M 70 200 C 50 160, 50 60, 90 40 C 120 30, 130 50, 150 50 C 170 50, 180 30, 210 40 C 250 60, 250 160, 230 200 C 220 220, 210 260, 200 330 C 190 350, 180 350, 175 320 C 170 260, 160 220, 150 220 C 140 220, 130 260, 125 320 C 120 350, 110 350, 100 330 C 90 260, 80 220, 70 200 Z"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="3"
                className="cursor-pointer transition-colors"
                animate={{
                  fill: selectedLayer.id === "enamel" ? "#e2e8f0" : "#f8fafc",
                  stroke: selectedLayer.id === "enamel" ? "#3b82f6" : "#cbd5e1",
                  scale: selectedLayer.id === "enamel" ? 1.02 : 1,
                }}
                onClick={() => setSelectedLayer(TOOTH_LAYERS[0])}
                style={{ transformOrigin: "center" }}
              />

              {/* INNER DENTIN LAYER */}
              <motion.path
                d="M 85 185 C 70 150, 70 80, 100 65 C 120 55, 130 70, 150 70 C 170 70, 180 55, 200 65 C 230 80, 230 150, 215 185 C 205 210, 195 240, 188 310 C 185 325, 175 325, 172 300 C 165 240, 158 200, 150 200 C 142 200, 135 240, 128 300 C 125 325, 115 325, 112 310 C 105 240, 95 210, 85 185 Z"
                fill="#fef9c3"
                stroke="#eab308"
                strokeWidth="2"
                className="cursor-pointer"
                animate={{
                  fill: selectedLayer.id === "dentin" ? "#fef08a" : "#fef9c3",
                  stroke: selectedLayer.id === "dentin" ? "#ca8a04" : "#eab308",
                  scale: selectedLayer.id === "dentin" ? 1.03 : 1,
                }}
                onClick={() => setSelectedLayer(TOOTH_LAYERS[1])}
                style={{ transformOrigin: "center" }}
              />

              {/* CENTRAL PULP CHAMBER */}
              <motion.path
                d="M 110 160 C 100 135, 100 110, 120 100 C 130 95, 135 105, 150 105 C 165 105, 170 95, 180 100 C 200 110, 200 135, 190 160 C 182 180, 180 200, 178 280 C 176 295, 172 295, 171 280 C 165 220, 158 175, 150 175 C 142 175, 135 220, 129 280 C 128 295, 124 295, 122 280 C 120 200, 118 180, 110 160 Z"
                fill="#fecaca"
                stroke="#ef4444"
                strokeWidth="2"
                className="cursor-pointer"
                animate={{
                  fill: selectedLayer.id === "pulp" ? "#fca5a5" : "#fecaca",
                  stroke: selectedLayer.id === "pulp" ? "#dc2626" : "#ef4444",
                  scale: selectedLayer.id === "pulp" ? 1.05 : 1,
                }}
                onClick={() => setSelectedLayer(TOOTH_LAYERS[2])}
                style={{ transformOrigin: "center" }}
              />

              {/* PULP BLOOD VESSELS (Wavy Lines Red/Blue) */}
              <g pointerEvents="none">
                <path d="M 150 105 Q 140 130 148 160 T 132 230" fill="none" stroke="#ef4444" strokeWidth="2.5" />
                <path d="M 150 105 Q 160 130 152 160 T 168 230" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
              </g>

              {/* INTERACTIVE CLICK PIN NODES */}
              {/* Enamel Pin */}
              <g className="cursor-pointer" onClick={() => setSelectedLayer(TOOTH_LAYERS[0])}>
                <motion.circle
                  cx="50"
                  cy="90"
                  r="10"
                  fill="#3b82f6"
                  animate={{ scale: selectedLayer.id === "enamel" ? [1, 1.3, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <circle cx="50" cy="90" r="4" fill="white" />
                <line x1="50" y1="90" x2="70" y2="90" stroke="#3b82f6" strokeWidth="2" strokeDasharray="3,3" />
              </g>

              {/* Dentin Pin */}
              <g className="cursor-pointer" onClick={() => setSelectedLayer(TOOTH_LAYERS[1])}>
                <motion.circle
                  cx="250"
                  cy="140"
                  r="10"
                  fill="#ca8a04"
                  animate={{ scale: selectedLayer.id === "dentin" ? [1, 1.3, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                />
                <circle cx="250" cy="140" r="4" fill="white" />
                <line x1="250" y1="140" x2="220" y2="140" stroke="#ca8a04" strokeWidth="2" strokeDasharray="3,3" />
              </g>

              {/* Pulp Pin */}
              <g className="cursor-pointer" onClick={() => setSelectedLayer(TOOTH_LAYERS[2])}>
                <motion.circle
                  cx="150"
                  cy="130"
                  r="10"
                  fill="#ef4444"
                  animate={{ scale: selectedLayer.id === "pulp" ? [1, 1.3, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                />
                <circle cx="150" cy="130" r="4" fill="white" />
              </g>

              {/* Root/Bone Pin */}
              <g className="cursor-pointer" onClick={() => setSelectedLayer(TOOTH_LAYERS[3])}>
                <motion.circle
                  cx="230"
                  cy="320"
                  r="10"
                  fill="#2563eb"
                  animate={{ scale: selectedLayer.id === "root" ? [1, 1.3, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 2, delay: 1.5 }}
                />
                <circle cx="230" cy="320" r="4" fill="white" />
                <line x1="230" y1="320" x2="195" y2="320" stroke="#2563eb" strokeWidth="2" strokeDasharray="3,3" />
              </g>
            </svg>

            {/* Hint for mobile users */}
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-4 text-center">
              * Tap on any color pulse to isolate the anatomical biological layer.
            </span>
          </div>

          {/* Interactive Layer Detail Display Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            
            {/* Quick List Tabs */}
            <div className="flex flex-wrap gap-2">
              {TOOTH_LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  id={`btn-layer-${layer.id}`}
                  onClick={() => setSelectedLayer(layer)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                    selectedLayer.id === layer.id
                      ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20"
                      : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-850"
                  }`}
                >
                  {layer.name.split(" ")[0]}
                </button>
              ))}
            </div>

            {/* Details Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLayer.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-850/80 shadow-xs space-y-6"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-750">
                    {selectedLayer.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-sans">
                      {selectedLayer.name}
                    </h3>
                    <span className="text-xs font-mono italic text-blue-500 dark:text-blue-400">
                      {selectedLayer.latinName}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 font-sans text-sm md:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  <p>{selectedLayer.description}</p>
                </div>

                <div className="p-5 rounded-2xl bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/10 dark:border-blue-500/20">
                  <h4 className="text-xs font-mono text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider mb-2">
                    Our Preventive Strategy
                  </h4>
                  <p className="text-sm font-sans text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedLayer.clinicRole}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 flex items-center gap-6">
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-950" src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=100" alt="Doctor" />
                <img className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-950" src="https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=100" alt="Doctor" />
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-sans font-medium">
                Our elite consultants teach preservation hygiene at every appointment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
