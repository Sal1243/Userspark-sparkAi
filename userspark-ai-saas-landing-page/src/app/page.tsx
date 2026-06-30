"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Problem from "@/components/Problem";
import LunaChat from "@/components/LunaChat";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Dashboard from "@/components/Dashboard";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function HomePage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerDashboardRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleOpenBooking = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* Sticky Transparent Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Hero Section */}
      <Hero onOpenBooking={handleOpenBooking} />

      {/* Stats Section */}
      <Stats />

      {/* Problem Section (Two-Column Comparison) */}
      <Problem />

      {/* Interactive Chatbot Funnel */}
      <LunaChat 
        onOpenBooking={handleOpenBooking} 
        onSubmissionSuccess={triggerDashboardRefresh} 
      />

      {/* Features Section */}
      <Features />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Live Workspace Dashboard Preview */}
      <Dashboard key={refreshKey} />

      {/* Testimonials Carousel Section */}
      <Testimonials />

      {/* FAQ Accordions Section */}
      <FAQ />

      {/* Large Final CTA Section */}
      <CTA onOpenBooking={handleOpenBooking} />

      {/* Footer Section */}
      <Footer />

      {/* Global Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBooking}
        onSuccess={triggerDashboardRefresh}
      />
    </div>
  );
}
