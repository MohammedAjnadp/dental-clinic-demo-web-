/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  description: string;
  category: "Cosmetic" | "Restorative" | "Orthodontics" | "Preventive" | "Surgical";
  iconName: string; // Dynamic Lucide icon key
  fullDescription: string;
  duration: string;
  costEstimate: string;
  processSteps: string[];
  benefits: string[];
  imageUrl: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  qualification: string;
  experience: string;
  specialization: string;
  imageUrl: string;
  bio: string;
  credentials: string[];
  rating: number;
}

export interface Review {
  id: string;
  patientName: string;
  treatment: string;
  rating: number;
  comment: string;
  date: string;
  avatarUrl: string;
  videoThumbUrl?: string;
  isVideo?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Treatments" | "Insurance & Pricing" | "Emergency";
}

export interface QuizOption {
  text: string;
  recommendation: string; // serviceId
  description: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: QuizOption[];
}

export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceId: string;
  doctorId: string;
  date: string;
  time: string;
  message?: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  createdAt: string;
}

export interface ClinicStat {
  id: string;
  value: string;
  label: string;
  subtext: string;
}

export interface BentoItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  size: "small" | "medium" | "large";
}
