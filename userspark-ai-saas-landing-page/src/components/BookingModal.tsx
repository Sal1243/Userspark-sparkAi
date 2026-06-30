"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, User, Mail, Building2, Phone, Sparkles, Loader2, CheckCircle2 } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function BookingModal({ isOpen, onClose, onSuccess }: BookingModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedDate, setSelectedDate] = useState("Thursday");
  const [selectedTime, setSelectedTime] = useState("2:00 PM");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const dates = ["Thursday", "Friday", "Monday", "Tuesday"];
  const times = ["9:00 AM", "11:00 AM", "2:00 PM", "4:30 PM"];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          company,
          phone,
          notes,
          bookingDate: selectedDate,
          bookingTime: selectedTime,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setIsConfirmed(true);
        onSuccess(); // Trigger dashboard refresh
      }
    } catch (err) {
      console.error("Failed to post booking:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setCompany("");
    setPhone("");
    setNotes("");
    setSelectedDate("Thursday");
    setSelectedTime("2:00 PM");
    setIsConfirmed(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            resetForm();
            onClose();
          }}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative bg-slate-900 border border-white/10 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl z-10 overflow-hidden"
        >
          {/* Neon Glow Header */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500" />

          {/* Close button */}
          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-950/40 rounded-xl border border-white/5 hover:border-white/10 transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {!isConfirmed ? (
            <form onSubmit={handleBookingSubmit} className="space-y-5">
              
              {/* Header */}
              <div className="text-center sm:text-left pr-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 flex items-center justify-center sm:justify-start gap-1">
                  <Sparkles className="w-3 h-3 text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
                  Secure Calendar Link
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">Book Your Free AI Demo</h3>
                <p className="text-xs text-slate-400 font-light mt-0.5">
                  See how Jessica will capture and qualify 100% of your website leads.
                </p>
              </div>

              {/* Day & Time Selector */}
              <div className="space-y-2.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Select Demo Day
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {dates.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDate(d)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedDate === d
                          ? "bg-purple-600/20 border-purple-500 text-white"
                          : "bg-slate-950/40 border-white/5 text-slate-300 hover:border-white/10"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Select Available Time Slot (EST)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {times.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedTime === t
                          ? "bg-purple-600/20 border-purple-500 text-white"
                          : "bg-slate-950/40 border-white/5 text-slate-300 hover:border-white/10"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <hr className="border-white/5" />

              {/* Form Input fields */}
              <div className="space-y-3.5">
                
                {/* Name */}
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-white/5 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work Email Address"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-white/5 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                {/* Company & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company Name"
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-white/5 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number (for SMS)"
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-white/5 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Notes */}
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional: Tell us what channels you want Jessica to automate (SMS, WhatsApp, Web, etc.)..."
                  rows={2}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-white/5 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting || !name || !email}
                className="w-full py-3.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Calendar className="w-4 h-4 text-purple-200" />
                    Confirm Demo Booking on {selectedDate} @ {selectedTime}
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-slate-500">
                🔒 Your data is fully encrypted and never sold to 3rd parties.
              </p>

            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-6"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8 animate-bounce" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white">Booking Confirmed!</h3>
                <p className="text-sm text-slate-300">
                  Congratulations <strong className="text-white">{name}</strong>, you are scheduled!
                </p>
                <div className="inline-block px-4 py-2 bg-slate-950/60 border border-white/5 rounded-2xl font-mono text-xs text-indigo-300 mt-2">
                  📅 {selectedDate} at {selectedTime} (EST)
                </div>
              </div>

              <p className="text-xs text-slate-400 max-w-sm mx-auto font-light leading-relaxed">
                Jessica is already working on your workspace guidelines. You will receive an SMS and email notification link shortly. Check the Live Dashboard preview on the page to see your record!
              </p>

              <button
                type="button"
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                className="px-6 py-2.5 bg-white hover:bg-slate-100 text-slate-950 font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Done
              </button>
            </motion.div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
