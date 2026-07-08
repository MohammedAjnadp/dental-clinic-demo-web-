/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { DOCTORS } from "../data";
import { Doctor } from "../types";
import { Award, CheckCircle2, Star, CalendarDays } from "lucide-react";

interface DoctorsSectionProps {
  onSelectDoctor: (doctorId: string) => void;
}

export default function DoctorsSection({ onSelectDoctor }: DoctorsSectionProps) {
  const handleBookDoctor = (id: string) => {
    onSelectDoctor(id);
    const bookSec = document.getElementById("book-appointment");
    if (bookSec) {
      bookSec.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="doctors" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/40">
            Aura Board
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
            Meet Our Clinical Directors
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
            Our specialists are respected clinical researchers, Ivy League alumni, and pioneers in computer-guided surgical dental medicine.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              id={`doctor-card-${doc.id}`}
              className="group rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-800 shadow-xs hover:shadow-xl hover:shadow-slate-200/40 dark:hover:shadow-none"
            >
              <div>
                {/* Doctor Portrait Image with Zoom hover */}
                <div className="relative h-80 overflow-hidden bg-slate-250">
                  <img
                    src={doc.imageUrl}
                    alt={doc.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
                  
                  {/* Rating / Meta float */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white">
                    <span className="text-xs font-mono font-bold bg-blue-600/90 backdrop-blur-md px-3 py-1.5 rounded-md">
                      {doc.role}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold bg-slate-900/80 backdrop-blur-md px-2.5 py-1.5 rounded-md">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {doc.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Info Container */}
                <div className="p-6 md:p-8 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold font-sans text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                      {doc.specialization}
                    </p>
                  </div>

                  <p className="text-sm font-sans text-slate-600 dark:text-slate-400 leading-relaxed">
                    {doc.bio}
                  </p>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">
                      Qualifications & Fellowships
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 font-sans">
                      {doc.qualification}
                    </p>
                  </div>

                  {/* Credentials checkmark list */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">
                      Core Endorsements
                    </span>
                    <div className="space-y-1.5">
                      {doc.credentials.map((cred, idx) => (
                        <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-500 dark:text-slate-450">
                          <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                          <span className="leading-normal">{cred}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action booking button */}
              <div className="p-6 md:p-8 border-t border-slate-150 dark:border-slate-850 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">
                  Experience: <strong className="text-slate-800 dark:text-white">{doc.experience}</strong>
                </span>

                <button
                  id={`btn-doctor-book-${doc.id}`}
                  onClick={() => handleBookDoctor(doc.id)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
                >
                  <CalendarDays className="w-4 h-4" /> Book Consult
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
