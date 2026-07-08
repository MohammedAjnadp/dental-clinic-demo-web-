/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        
        {/* Left Column (Branding & Description) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center text-white font-mono font-bold text-sm">
              A
            </div>
            <div className="font-sans tracking-tight">
              <span className="font-extrabold text-white text-base">AURA</span>
              <span className="text-[10px] font-mono uppercase text-slate-500 block leading-none">DENTAL STUDIO</span>
            </div>
          </div>
          <p className="text-sm font-sans text-slate-450 leading-relaxed max-w-sm">
            Experience the future of oral health care. Blending luxurious clinical design, Ivy League surgical excellence, and cutting-edge computerized dentistry.
          </p>
          <div className="flex items-center gap-2.5 text-xs text-slate-500 font-sans">
            <ShieldCheck className="w-4 h-4 text-blue-500" /> ADA Certified Clinic &bull; HIPAA Compliant
          </div>
        </div>

        {/* Second Column (Quick Links) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
            Navigation
          </h4>
          <div className="flex flex-col gap-2.5 text-sm font-sans">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#anatomy" className="hover:text-white transition-colors">Tooth Anatomy</a>
            <a href="#transformations" className="hover:text-white transition-colors">Before & After</a>
            <a href="#journey" className="hover:text-white transition-colors">Patient Journey</a>
            <a href="#doctors" className="hover:text-white transition-colors">Our Board</a>
          </div>
        </div>

        {/* Third Column (Services Quick Link) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
            Treatments
          </h4>
          <div className="flex flex-col gap-2.5 text-sm font-sans">
            <a href="#services" className="hover:text-white transition-colors">Dental Implants</a>
            <a href="#services" className="hover:text-white transition-colors">Porcelain Veneers</a>
            <a href="#services" className="hover:text-white transition-colors">Invisalign Aligners</a>
            <a href="#services" className="hover:text-white transition-colors">Zoom Laser Whitening</a>
            <a href="#services" className="hover:text-white transition-colors">Microscopic Root Canals</a>
          </div>
        </div>

        {/* Fourth Column (Regulatory Disclaimer & emergency) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
            Clinical Notice
          </h4>
          <p className="text-xs font-sans leading-relaxed text-slate-500">
            Aura Dental Studio is an independent clinical institution. The medical information provided herein is for clinical educational purposes and does not constitute absolute personal diagnosis.
          </p>
          <p className="text-xs font-sans leading-relaxed text-slate-500">
            Priority callout fees apply for after-hours emergency treatments.
          </p>
        </div>

      </div>

      <hr className="max-w-7xl mx-auto border-slate-800 my-10" />

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row gap-6 justify-between items-center text-xs font-mono text-slate-500">
        <div>
          &copy; {currentYear} Aura Dental Studio NYC. All rights reserved. Registered Clinical License #780219.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Shield</a>
          <a href="#" className="hover:text-white transition-colors">Clinical Standards</a>
          <a href="#" className="hover:text-white transition-colors">Consent Notice</a>
        </div>
      </div>
    </footer>
  );
}
