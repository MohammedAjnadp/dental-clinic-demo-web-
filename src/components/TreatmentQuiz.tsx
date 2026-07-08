/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QUIZ_QUESTIONS, SERVICES } from "../data";
import { Service } from "../types";
import { Check, ArrowRight, RotateCcw, Calendar, HelpCircle } from "lucide-react";

interface TreatmentQuizProps {
  onSelectRecommendedService: (serviceId: string) => void;
}

export default function TreatmentQuiz({ onSelectRecommendedService }: TreatmentQuizProps) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [recommendation, setRecommendation] = useState<Service | null>(null);

  const handleOptionSelect = (questionId: number, recId: string) => {
    const updatedAnswers = { ...answers, [questionId]: recId };
    setAnswers(updatedAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate final recommendation based on answers
      // We take the majority recommendation, or default to the last selected one
      const tallies: Record<string, number> = {};
      (Object.values(updatedAnswers) as string[]).forEach((rec) => {
        tallies[rec] = (tallies[rec] || 0) + 1;
      });

      let topRecommendation = Object.keys(tallies).reduce((a, b) => (tallies[a] > tallies[b] ? a : b));
      const service = SERVICES.find((s) => s.id === topRecommendation) || SERVICES[0];
      setRecommendation(service);
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setQuizFinished(false);
    setRecommendation(null);
  };

  const handleBookNow = () => {
    if (recommendation) {
      onSelectRecommendedService(recommendation.id);
      // Smooth scroll to booking
      const bookSec = document.getElementById("book-appointment");
      if (bookSec) {
        bookSec.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="quiz" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background radial glowing gradients */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" /> Treatment Finder
          </div>
          <h2 className="text-4xl font-sans font-bold tracking-tight mb-4">
            Bespoke Smile Consultation
          </h2>
          <p className="text-slate-400 text-sm md:text-base font-sans">
            Answer 3 quick lifestyle questions. Our algorithmic finder dynamically recommends the ideal treatment roadmap for you.
          </p>
        </div>

        {/* Quiz Frame */}
        <div className="bg-slate-850 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl min-h-[380px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {!quizFinished ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* Step Indicator */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-blue-400 font-semibold tracking-wider">
                    QUESTION {currentStep + 1} OF {QUIZ_QUESTIONS.length}
                  </span>
                  <div className="flex gap-1.5">
                    {QUIZ_QUESTIONS.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-12 h-1.5 rounded-full transition-all duration-300 ${
                          idx <= currentStep ? "bg-blue-500" : "bg-slate-800"
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Question Text */}
                <h3 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight">
                  {QUIZ_QUESTIONS[currentStep].text}
                </h3>

                {/* Options List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {QUIZ_QUESTIONS[currentStep].options.map((option, oIdx) => (
                    <button
                      key={oIdx}
                      id={`quiz-opt-${currentStep}-${oIdx}`}
                      onClick={() => handleOptionSelect(QUIZ_QUESTIONS[currentStep].id, option.recommendation)}
                      className="group text-left p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-6 h-6 rounded-full border border-slate-700 group-hover:border-blue-500 flex items-center justify-center text-xs text-blue-400 font-mono transition-colors">
                          {String.fromCharCode(65 + oIdx)}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                            {option.text}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Recommendation Screen */
              <motion.div
                key="recommendation"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-8 text-center md:text-left"
              >
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-full md:w-2/5 max-h-[220px] rounded-2xl overflow-hidden shadow-xl border border-slate-800">
                    <img
                      src={recommendation?.imageUrl}
                      alt={recommendation?.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover max-h-[220px]"
                    />
                  </div>

                  <div className="flex-1 space-y-4">
                    <span className="inline-block text-xs font-mono font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-md">
                      Recommended Therapy
                    </span>
                    <h3 className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight">
                      {recommendation?.name}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {recommendation?.description} {recommendation?.fullDescription.substring(0, 130)}...
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-slate-400 pt-1">
                      <div>
                        <span className="text-slate-500">EST. DURATION:</span> {recommendation?.duration}
                      </div>
                      <div>
                        <span className="text-slate-500">INVESTMENT:</span> {recommendation?.costEstimate}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits Check list */}
                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 text-left">
                  <h4 className="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-3">
                    Key Preserved Benefits
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {recommendation?.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendation CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
                  <button
                    id="btn-quiz-book-rec"
                    onClick={handleBookNow}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all duration-300 shadow-lg shadow-blue-500/20 active:scale-95"
                  >
                    <Calendar className="w-4 h-4" /> Book Recommended Service
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    id="btn-quiz-restart"
                    onClick={resetQuiz}
                    className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-slate-800 hover:bg-slate-750 text-slate-300 font-medium text-sm transition-all duration-300"
                  >
                    <RotateCcw className="w-4 h-4" /> Retake Consultation
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
