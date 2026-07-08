/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Preloader() {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 850); // Under 1 second complete loading

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          id="brand-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center text-white"
        >
          <div className="space-y-4 text-center">
            {/* Spinning custom concentric circles representing alignment */}
            <div className="relative flex items-center justify-center mx-auto mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="w-16 h-16 rounded-full border-2 border-blue-500 border-t-transparent border-b-transparent"
              ></motion.div>
              <div className="absolute w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center font-mono font-extrabold text-xs">
                A
              </div>
            </div>

            <motion.h1
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.4em", opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-lg md:text-xl font-extrabold font-sans tracking-widest text-white leading-none"
            >
              AURA
            </motion.h1>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
              DENTAL CLINICAL STUDIO
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
