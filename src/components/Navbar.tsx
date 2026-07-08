/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, CalendarCheck2 } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Monitor scroll for glass effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor dark mode
  useEffect(() => {
    // Check local storage or system preference
    const savedTheme = localStorage.getItem("aura_theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const isDark = !darkMode;
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("aura_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("aura_theme", "light");
    }
  };

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Anatomy", href: "#anatomy" },
    { name: "Transformations", href: "#transformations" },
    { name: "Journey", href: "#journey" },
    { name: "Our Board", href: "#doctors" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/40 dark:border-slate-850 shadow-xs py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2.5 group"
          >
            {/* Minimal Luxury Logo Mark */}
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center text-white font-mono font-bold text-sm shadow-md shadow-blue-500/10 transition-transform group-hover:scale-105">
              A
            </div>
            <div className="font-sans tracking-tight">
              <span className="font-extrabold text-slate-900 dark:text-white text-base">AURA</span>
              <span className="text-xs font-mono uppercase text-slate-450 dark:text-slate-500 block leading-none">DENTAL STUDIO</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-wider uppercase font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase().replace(/ /g, "-")}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Header Options (Desktop Only) */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Theme toggle */}
            <button
              id="btn-theme-toggle"
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl border border-slate-200/50 hover:border-slate-300 dark:border-slate-850 dark:hover:border-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Quick appointment highlight button */}
            <a
              id="btn-nav-book"
              href="#book-appointment"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector("#book-appointment");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-slate-900/5 hover:scale-[1.02]"
            >
              <CalendarCheck2 className="w-4 h-4" /> Book Appointment
            </a>

          </div>

          {/* Mobile Actions and Burger */}
          <div className="flex lg:hidden items-center gap-3">
            
            {/* Quick theme toggle on mobile */}
            <button
              id="btn-theme-toggle-mobile"
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/50 dark:bg-slate-900 dark:border-slate-850 text-slate-500 cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile menu trigger */}
            <button
              id="btn-mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/50 dark:bg-slate-900 dark:border-slate-850 text-slate-600 dark:text-slate-300"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

          </div>

        </div>
      </nav>

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-35 bg-white dark:bg-slate-950 pt-28 px-6 lg:hidden flex flex-col justify-between pb-8">
          <div className="space-y-6 flex flex-col items-start font-sans text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                id={`mobile-nav-link-${link.name.toLowerCase().replace(/ /g, "-")}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors block"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="space-y-4">
            <a
              id="btn-mobile-nav-book"
              href="#book-appointment"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                const target = document.querySelector("#book-appointment");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full text-center py-4 rounded-xl bg-blue-600 text-white text-sm font-semibold uppercase tracking-wider block shadow-lg"
            >
              Book Your Consultation
            </a>

            <div className="text-center text-[10px] font-mono text-slate-400">
              * VALET PARKING & INSURANCE INCLUDED
            </div>
          </div>
        </div>
      )}
    </>
  );
}
