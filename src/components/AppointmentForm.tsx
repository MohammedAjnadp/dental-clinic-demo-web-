/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES, DOCTORS } from "../data";
import { Appointment } from "../types";
import { Calendar, User, Phone, Mail, FileText, Clock, Sparkles, Check, Trash2, ShieldCheck, Heart, UserCheck } from "lucide-react";

interface AppointmentFormProps {
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
  selectedDoctorId: string;
  setSelectedDoctorId: (id: string) => void;
}

export default function AppointmentForm({
  selectedServiceId,
  setSelectedServiceId,
  selectedDoctorId,
  setSelectedDoctorId
}: AppointmentFormProps) {
  // Stored bookings
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [activeTab, setActiveTab] = useState<"book" | "portal">("book");

  // Form State
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [serviceId, setServiceId] = useState<string>("");
  const [doctorId, setDoctorId] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  // UI state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [newAppointment, setNewAppointment] = useState<Appointment | null>(null);

  // Load appointments on mount
  useEffect(() => {
    const saved = localStorage.getItem("aura_appointments");
    if (saved) {
      try {
        setAppointments(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Sync serviceId with prop
  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  // Sync doctorId with prop
  useEffect(() => {
    if (selectedDoctorId) {
      setDoctorId(selectedDoctorId);
    }
  }, [selectedDoctorId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !serviceId || !doctorId || !date || !time) {
      alert("Please populate all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API communication
    setTimeout(() => {
      const created: Appointment = {
        id: "aura-" + Math.random().toString(36).substr(2, 9),
        name,
        email,
        phone,
        serviceId,
        doctorId,
        date,
        time,
        message,
        status: "Confirmed", // Instant VIP confirmation for premium feel
        createdAt: new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric"
        })
      };

      const updated = [created, ...appointments];
      setAppointments(updated);
      localStorage.setItem("aura_appointments", JSON.stringify(updated));

      setNewAppointment(created);
      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset Form fields
      setName("");
      setEmail("");
      setPhone("");
      setServiceId("");
      setDoctorId("");
      setDate("");
      setTime("");
      setMessage("");
      setSelectedServiceId("");
      setSelectedDoctorId("");
    }, 1200);
  };

  const handleDelete = (id: string) => {
    const filtered = appointments.filter((app) => app.id !== id);
    setAppointments(filtered);
    localStorage.setItem("aura_appointments", JSON.stringify(filtered));
  };

  const getService = (id: string) => SERVICES.find((s) => s.id === id);
  const getDoctor = (id: string) => DOCTORS.find((d) => d.id === id);

  return (
    <section id="book-appointment" className="py-24 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Toggleable Luxury Header */}
        <div className="flex flex-col items-center mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex p-1.5 bg-white dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800 rounded-full mb-8 shadow-xs">
            <button
              id="btn-tab-book"
              onClick={() => setActiveTab("book")}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === "book"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              Scheduler
            </button>
            <button
              id="btn-tab-portal"
              onClick={() => setActiveTab("portal")}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === "portal"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              Patient Portal
              {appointments.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] flex items-center justify-center font-bold font-mono">
                  {appointments.length}
                </span>
              )}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "book" ? (
              <motion.div
                key="header-book"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/40">
                  Concierge Desk
                </span>
                <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
                  Schedule Your Experience
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
                  Reserve your private consultation. Our staff coordinates customized, comfortable journeys tailored completely to your calendar.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="header-portal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-100 dark:border-emerald-900/40">
                  Active Patient Portal
                </span>
                <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
                  Your Dental Dashboard
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 font-sans">
                  Secure access to your booked appointments, active clinical team details, and custom preparation guides.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Outer Form Frame */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === "book" ? (
              /* BOOKING FORM VIEW */
              <motion.div
                key="view-book"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white dark:bg-slate-950 rounded-3xl border border-slate-150 dark:border-slate-850 p-8 md:p-12 shadow-xl relative overflow-hidden"
              >
                {/* Visual Accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-500"></div>

                {!isSuccess ? (
                  <form onSubmit={handleSubmit} className="space-y-8 font-sans">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Name input */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          Patient Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <input
                            id="input-name"
                            type="text"
                            required
                            placeholder="e.g. Victoria Thorne"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                          />
                        </div>
                      </div>

                      {/* Phone input */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <input
                            id="input-phone"
                            type="tel"
                            required
                            placeholder="+1 (555) 000-0000"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                          />
                        </div>
                      </div>

                      {/* Email input */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <input
                            id="input-email"
                            type="email"
                            required
                            placeholder="username@domain.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                          />
                        </div>
                      </div>

                      {/* Select service */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          Desired Treatment *
                        </label>
                        <div className="relative">
                          <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <select
                            id="select-service"
                            required
                            value={serviceId}
                            onChange={(e) => setServiceId(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-sm appearance-none"
                          >
                            <option value="">Choose Service...</option>
                            {SERVICES.map((serv) => (
                              <option key={serv.id} value={serv.id}>
                                {serv.name} ({serv.costEstimate})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Select doctor */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          Clinical Specialist *
                        </label>
                        <div className="relative">
                          <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <select
                            id="select-doctor"
                            required
                            value={doctorId}
                            onChange={(e) => setDoctorId(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-sm appearance-none"
                          >
                            <option value="">Choose Doctor...</option>
                            {DOCTORS.map((doc) => (
                              <option key={doc.id} value={doc.id}>
                                {doc.name} - {doc.experience} Experience
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Date selection */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          Preferred Date *
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <input
                            id="input-date"
                            type="date"
                            required
                            min={new Date().toISOString().split("T")[0]}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                          />
                        </div>
                      </div>

                      {/* Time selection */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          Preferred Time *
                        </label>
                        <div className="relative">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <select
                            id="select-time"
                            required
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-sm appearance-none"
                          >
                            <option value="">Choose Slot...</option>
                            <option value="09:00 AM">09:00 AM (VIP Private Slot)</option>
                            <option value="10:30 AM">10:30 AM</option>
                            <option value="01:00 PM">01:00 PM</option>
                            <option value="02:30 PM">02:30 PM</option>
                            <option value="04:00 PM">04:00 PM (Final Consultation)</option>
                          </select>
                        </div>
                      </div>

                      {/* Message details */}
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          Clinical Context or Special Requests (Optional)
                        </label>
                        <div className="relative">
                          <FileText className="absolute left-4 top-4.5 w-4.5 h-4.5 text-slate-400" />
                          <textarea
                            id="textarea-message"
                            placeholder="Share if you suffer from dental anxiety, have specific food preferences, or require custom concierge services..."
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                          ></textarea>
                        </div>
                      </div>
                    </div>

                    {/* Trust indicators */}
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-6 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 text-xs text-slate-500">
                      <span className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-blue-600" /> Certified HIPAA Compliant Storage
                      </span>
                      <span className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-emerald-600" /> 100% Pain-free computerized technology
                      </span>
                    </div>

                    <button
                      id="btn-submit-appointment"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm tracking-wide transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98] disabled:opacity-50"
                    >
                      {isSubmitting ? "Validating schedule & slot availability..." : "Confirm Secure Clinical Booking"}
                    </button>
                  </form>
                ) : (
                  /* SUCCESS ANIMATION VIEW */
                  <motion.div
                    key="success-card"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
                      <Check className="w-10 h-10" strokeWidth={3} />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
                        Appointment Confirmed
                      </h3>
                      <p className="text-slate-500 max-w-lg mx-auto text-sm">
                        Welcome to Aura. Your private, custom consultations have been locked in. We have dispatched your digital preparation guide to your email.
                      </p>
                    </div>

                    {/* Summary Card */}
                    <div className="max-w-md mx-auto p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 text-left border border-slate-200/40 dark:border-slate-800 space-y-4">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block uppercase">PATIENT</span>
                        <strong className="text-slate-800 dark:text-white font-sans text-sm">{newAppointment?.name}</strong>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase">TREATMENT</span>
                          <strong className="text-slate-800 dark:text-white font-sans text-xs">{getService(newAppointment?.serviceId || "")?.name}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase">SPECIALIST</span>
                          <strong className="text-slate-800 dark:text-white font-sans text-xs">{getDoctor(newAppointment?.doctorId || "")?.name}</strong>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase">DATE</span>
                          <strong className="text-slate-800 dark:text-white font-sans text-xs">{newAppointment?.date}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase">TIME SLOT</span>
                          <strong className="text-slate-800 dark:text-white font-sans text-xs">{newAppointment?.time}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center gap-4 pt-4">
                      <button
                        id="btn-after-success-book"
                        onClick={() => setIsSuccess(false)}
                        className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-slate-500 border border-slate-200/80 hover:bg-slate-100 transition-colors"
                      >
                        Book Another
                      </button>
                      <button
                        id="btn-after-success-portal"
                        onClick={() => {
                          setIsSuccess(false);
                          setActiveTab("portal");
                        }}
                        className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-slate-900 text-white dark:bg-white dark:text-slate-900 transition-colors"
                      >
                        Go to Patient Portal
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              /* PORTAL / LIST VIEW */
              <motion.div
                key="view-portal"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {appointments.length === 0 ? (
                  <div className="bg-white dark:bg-slate-950 p-12 rounded-3xl border border-slate-150 dark:border-slate-850 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center mx-auto border border-slate-150">
                      <Calendar className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        No Bookings Found
                      </h3>
                      <p className="text-slate-500 max-w-sm mx-auto text-sm">
                        You do not currently have any active clinical consultations reserved under this browser session.
                      </p>
                    </div>
                    <button
                      id="btn-portal-book-now"
                      onClick={() => setActiveTab("book")}
                      className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider transition-colors"
                    >
                      Book Your First Consultation
                    </button>
                  </div>
                ) : (
                  appointments.map((app) => {
                    const service = getService(app.serviceId);
                    const doctor = getDoctor(app.doctorId);
                    return (
                      <div
                        key={app.id}
                        id={`portal-booking-${app.id}`}
                        className="bg-white dark:bg-slate-950 rounded-3xl border border-slate-150 dark:border-slate-850 p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-6 justify-between items-start md:items-center relative overflow-hidden"
                      >
                        {/* Status border left */}
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500"></div>

                        <div className="space-y-4 flex-1">
                          <div className="flex flex-wrap gap-2 items-center">
                            <span className="text-xs font-mono font-bold text-slate-500">
                              REF: #{app.id.toUpperCase()}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                              Confirmed (VIP)
                            </span>
                            <span className="text-slate-400 text-xs font-mono">
                              Booked on {app.createdAt}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4">
                            <div>
                              <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">
                                Patient Name
                              </span>
                              <strong className="text-slate-800 dark:text-white font-sans text-sm block">
                                {app.name}
                              </strong>
                              <span className="text-xs text-slate-500 font-sans block">{app.email}</span>
                            </div>

                            <div>
                              <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">
                                Treatment & Specialist
                              </span>
                              <strong className="text-blue-600 dark:text-blue-400 font-sans text-sm block">
                                {service?.name}
                              </strong>
                              <span className="text-xs text-slate-500 font-sans block">
                                with {doctor?.name}
                              </span>
                            </div>

                            <div>
                              <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">
                                Scheduled Time
                              </span>
                              <strong className="text-slate-800 dark:text-white font-sans text-sm block">
                                {app.date}
                              </strong>
                              <span className="text-xs text-slate-500 font-mono block">
                                {app.time}
                              </span>
                            </div>
                          </div>

                          {app.message && (
                            <p className="text-xs text-slate-500 bg-slate-50 dark:bg-slate-900 p-3.5 rounded-xl border border-slate-100 dark:border-slate-850 font-sans">
                              <strong>Patient Message:</strong> "{app.message}"
                            </p>
                          )}
                        </div>

                        <div className="shrink-0 flex flex-col items-stretch gap-2 w-full md:w-auto">
                          {/* Cancel Booking */}
                          <button
                            id={`btn-cancel-app-${app.id}`}
                            onClick={() => handleDelete(app.id)}
                            className="px-4 py-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Cancel Booking
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
