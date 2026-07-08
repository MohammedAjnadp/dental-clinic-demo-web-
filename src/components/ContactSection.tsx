/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Phone, Mail, MapPin, Clock, ExternalLink, CalendarClock, MessageCircle, AlertTriangle } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/40">
            Studio Location
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
            Connect with Our Concierge
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
            Have questions or ready to coordinate your visit? Reach our clinical front office or dial our priority emergency team around the clock.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Clinical Details (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            
            {/* Communication Details */}
            <div className="space-y-6">
              
              {/* Address card */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl text-blue-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">Address</span>
                  <p className="text-sm font-sans text-slate-800 dark:text-slate-200 font-semibold">
                    Aura Dental Studio, 750 Fifth Avenue, Suite 1200
                  </p>
                  <p className="text-xs text-slate-500">Midtown Manhattan, New York, NY 10019</p>
                </div>
              </div>

              {/* Phone card */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl text-blue-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">Concierge Desk</span>
                  <a href="tel:+12125550190" className="text-sm font-sans text-slate-800 dark:text-slate-200 font-semibold hover:text-blue-500 transition-colors block">
                    +1 (212) 555-0190
                  </a>
                  <p className="text-xs text-slate-500">General questions, pre-approvals, billing inquiries</p>
                </div>
              </div>

              {/* Emergency Hotline */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-red-500/5 dark:bg-red-500/10 border border-red-500/10 rounded-2xl text-red-500">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-red-500 block uppercase font-bold">24/7 Priority Emergency</span>
                  <a href="tel:+12125550199" className="text-sm font-sans text-red-600 dark:text-red-400 font-bold hover:underline transition-all block">
                    +1 (212) 555-0199
                  </a>
                  <p className="text-xs text-slate-500">Immediate trauma, structural fracture support, toothaches</p>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl text-blue-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">Email</span>
                  <a href="mailto:concierge@auradental.com" className="text-sm font-sans text-slate-800 dark:text-slate-200 font-semibold hover:text-blue-500 transition-colors block">
                    concierge@auradental.com
                  </a>
                  <p className="text-xs text-slate-500">Secured clinical documents, referrals, credentials</p>
                </div>
              </div>

            </div>

            {/* Structured Table: Opening Hours */}
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-bold font-sans text-slate-900 dark:text-white">
                  Clinical Session Hours
                </h3>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between py-1.5 border-b border-slate-200/50 dark:border-slate-800">
                  <span className="text-slate-500">MONDAY - THURSDAY</span>
                  <span className="font-sans font-semibold text-slate-800 dark:text-slate-200">08:00 AM - 06:00 PM</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/50 dark:border-slate-800">
                  <span className="text-slate-500">FRIDAY</span>
                  <span className="font-sans font-semibold text-slate-800 dark:text-slate-200">08:00 AM - 04:00 PM</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/50 dark:border-slate-800">
                  <span className="text-slate-500">SATURDAY</span>
                  <span className="font-sans font-semibold text-slate-800 dark:text-slate-200">09:00 AM - 02:00 PM (By Appt)</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-500">SUNDAY</span>
                  <span className="font-sans font-bold text-red-500 dark:text-red-400">Emergency Callout Only</span>
                </div>
              </div>
            </div>

          </div>

          {/* Luxury Mock Map Radars (Right 7 cols) */}
          <div className="lg:col-span-7 rounded-3xl border border-slate-150 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 p-8 flex flex-col justify-between overflow-hidden relative min-h-[460px]">
            
            {/* Background Map Grid Pattern (Using pure modern CSS) */}
            <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#3b82f6 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
            
            {/* Top row */}
            <div className="flex justify-between items-start relative z-10">
              <div className="space-y-1">
                <span className="text-xs font-mono text-blue-500 font-bold uppercase tracking-widest block">
                  Studio Coordinates
                </span>
                <p className="text-sm font-sans text-slate-700 dark:text-slate-300">
                  40.7624° N, 73.9738° W
                </p>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-mono text-slate-600 dark:text-slate-300 shadow-xs"
              >
                OPEN DIRECTIONS <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Center Map Visual Graphic */}
            <div className="flex items-center justify-center my-12 relative z-10">
              <div className="relative">
                {/* Outer concentric pulsing rings */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-blue-500/10 animate-ping"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-blue-500/20"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-blue-500/30"></div>

                {/* Main pin point */}
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 border-4 border-white dark:border-slate-900 relative z-20">
                  <MapPin className="w-4 h-4" />
                </div>
                
                {/* Floating card explaining neighborhood */}
                <div className="absolute left-1/2 top-14 -translate-x-1/2 w-56 p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/50 dark:border-slate-850 shadow-xl text-center">
                  <strong className="text-xs font-sans text-slate-800 dark:text-white block">AURA DENTAL NY</strong>
                  <span className="text-[10px] font-mono text-slate-400 block mt-0.5">Adjacent to central park Plaza</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center relative z-10 text-xs font-mono">
              <span className="text-slate-400">
                * Private valet parking available for VIP patients
              </span>

              {/* WhatsApp direct launch */}
              <a
                href="https://wa.me/12125550190"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
              >
                <MessageCircle className="w-4 h-4" /> Chat via WhatsApp Concierge
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
