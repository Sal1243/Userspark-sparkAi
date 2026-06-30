"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Sparkles, Building2, TrendingUp, ChevronRight, CheckCircle2, ArrowRight, Loader2, Send, Mail } from "lucide-react";

interface LunaChatProps {
  onOpenBooking: () => void;
  onSubmissionSuccess?: () => void; // Optional callback to trigger dashboard refresh
}

export default function LunaChat({ onOpenBooking, onSubmissionSuccess }: LunaChatProps) {
  const [step, setStep] = useState(1);
  const [businessType, setBusinessType] = useState("");
  const [leadVolume, setLeadVolume] = useState("");
  const [biggestProblem, setBiggestProblem] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [calculatedValue, setCalculatedValue] = useState<number | null>(null);
  const [savedToDb, setSavedToDb] = useState(false);

  const businessOptions = [
    { label: "Roofing", icon: "🏠" },
    { label: "Real Estate", icon: "🏢" },
    { label: "Dental", icon: "🦷" },
    { label: "Agency", icon: "🚀" },
    { label: "Other", icon: "💼" },
  ];

  const leadVolumeOptions = [
    { label: "0-50", desc: "Starter pipeline" },
    { label: "50-200", desc: "Steady flow" },
    { label: "200-500", desc: "High growth" },
    { label: "500+", desc: "Enterprise scale" },
  ];

  const problemOptions = [
    { label: "Missed calls", desc: "Overwhelmed with manual calls" },
    { label: "No follow-up", desc: "Leads go cold too quickly" },
    { label: "Low conversions", desc: "Difficulty qualifying prospects" },
    { label: "Manual work", desc: "Too much repetitive data entry" },
  ];

  const handleNextStep = () => {
    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      // Calculate opportunity instantly for representation
      let baseValuePerLead = 150;
      if (businessType === "Roofing") baseValuePerLead = 450;
      else if (businessType === "Real Estate") baseValuePerLead = 600;
      else if (businessType === "Dental") baseValuePerLead = 250;
      else if (businessType === "Agency") baseValuePerLead = 300;

      let leadCount = 25;
      if (leadVolume === "0-50") leadCount = 25;
      else if (leadVolume === "50-200") leadCount = 125;
      else if (leadVolume === "200-500") leadCount = 350;
      else if (leadVolume === "500+") leadCount = 750;

      const value = Math.round(leadCount * baseValuePerLead * 0.20 * 12);
      setCalculatedValue(value);
      setStep(4);
    }
  };

  const submitFunnel = async () => {
    if (!email) return;
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/funnel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessType,
          leadVolume,
          biggestProblem,
          email,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setSavedToDb(true);
        if (onSubmissionSuccess) {
          onSubmissionSuccess();
        }
      }
    } catch (error) {
      console.error("Error saving funnel submission:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setBusinessType("");
    setLeadVolume("");
    setBiggestProblem("");
    setEmail("");
    setCalculatedValue(null);
    setSavedToDb(false);
  };

  return (
    <section id="funnel" className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background radial spotlight */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[70%] h-[50%] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Interactive Opportunity Calculator</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Calculate Your Automation Value
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-sm sm:text-base text-slate-400 max-w-xl mx-auto font-light"
          >
            In less than 30 seconds, Jessica will analyze your lead pipeline and calculate your untapped revenue potential.
          </motion.p>
        </div>

        {/* Funnel Box */}
        <div className="bg-slate-900/60 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Header of Chatbox */}
          <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white">
                <Bot className="w-5.5 h-5.5 text-purple-100" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Jessica (AI Assistant)</h3>
                <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Analyzing pipeline live
                </p>
              </div>
            </div>
            
            {/* Step Counter */}
            {step <= 3 && (
              <div className="text-xs text-slate-400 font-mono">
                Step <span className="text-purple-400 font-bold">{step}</span> of 3
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            
            {/* STEP 1: BUSINESS TYPE */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 max-w-[85%]">
                  <p className="text-sm sm:text-base text-slate-200">
                    &ldquo;Hi! Let&apos;s calculate your custom automation opportunity. First, <strong>what business are you in?</strong>&rdquo;
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 pt-4">
                  {businessOptions.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => setBusinessType(opt.label)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-200 ${
                        businessType === opt.label
                          ? "bg-purple-600/20 border-purple-500 shadow-lg shadow-purple-500/10 text-white scale-[1.03]"
                          : "bg-slate-950/40 border-white/5 text-slate-300 hover:border-white/10 hover:bg-slate-950/80 hover:text-white"
                      }`}
                    >
                      <span className="text-2xl mb-2">{opt.icon}</span>
                      <span className="text-xs font-semibold">{opt.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex justify-end pt-6">
                  <button
                    disabled={!businessType}
                    onClick={handleNextStep}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold rounded-xl flex items-center gap-1.5 shadow-lg active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Next Question
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: LEAD VOLUME */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 max-w-[85%]">
                  <p className="text-sm sm:text-base text-slate-200">
                    &ldquo;Great, <span className="text-purple-300 font-semibold">{businessType}</span>! Next, <strong>how many leads do you typically receive each month?</strong>&rdquo;
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {leadVolumeOptions.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => setLeadVolume(opt.label)}
                      className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 ${
                        leadVolume === opt.label
                          ? "bg-purple-600/20 border-purple-500 shadow-lg shadow-purple-500/10 text-white scale-[1.02]"
                          : "bg-slate-950/40 border-white/5 text-slate-300 hover:border-white/10 hover:bg-slate-950/80 hover:text-white"
                      }`}
                    >
                      <div>
                        <span className="text-base font-bold block">{opt.label} leads / month</span>
                        <span className="text-xs text-slate-400">{opt.desc}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        leadVolume === opt.label ? "border-purple-400 bg-purple-500" : "border-white/20"
                      }`}>
                        {leadVolume === opt.label && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between pt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="px-5 py-3 border border-white/10 text-slate-300 hover:text-white rounded-xl hover:bg-white/5 transition-all text-xs font-semibold cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    disabled={!leadVolume}
                    onClick={handleNextStep}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold rounded-xl flex items-center gap-1.5 shadow-lg active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Next Question
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: BIGGEST PROBLEM */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 max-w-[85%]">
                  <p className="text-sm sm:text-base text-slate-200">
                    &ldquo;Understood! Underperforming leads or high lead volumes require different strategies. <strong>What is your biggest current problem?</strong>&rdquo;
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {problemOptions.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => setBiggestProblem(opt.label)}
                      className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 ${
                        biggestProblem === opt.label
                          ? "bg-purple-600/20 border-purple-500 shadow-lg shadow-purple-500/10 text-white scale-[1.02]"
                          : "bg-slate-950/40 border-white/5 text-slate-300 hover:border-white/10 hover:bg-slate-950/80 hover:text-white"
                      }`}
                    >
                      <div>
                        <span className="text-sm font-bold block">{opt.label}</span>
                        <span className="text-xs text-slate-400">{opt.desc}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        biggestProblem === opt.label ? "border-purple-400 bg-purple-500" : "border-white/20"
                      }`}>
                        {biggestProblem === opt.label && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between pt-6">
                  <button
                    onClick={() => setStep(2)}
                    className="px-5 py-3 border border-white/10 text-slate-300 hover:text-white rounded-xl hover:bg-white/5 transition-all text-xs font-semibold cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    disabled={!biggestProblem}
                    onClick={handleNextStep}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold rounded-xl flex items-center gap-1.5 shadow-lg active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Calculate Results
                    <Sparkles className="w-4 h-4 text-purple-200" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: CALCULATED RESULTS */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 text-center"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2">
                  <CheckCircle2 className="w-8 h-8 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-indigo-400">
                    Analysis Completed
                  </h4>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Jessica calculated your automation opportunity.
                  </h3>
                  <p className="text-slate-400 text-sm max-w-lg mx-auto font-light">
                    Based on your industry ({businessType}), monthly volume ({leadVolume} leads), and solving {biggestProblem.toLowerCase()}, you can automate:
                  </p>
                </div>

                {/* Big Opportunity Number */}
                <div className="my-8 py-6 px-4 bg-gradient-to-b from-purple-500/10 to-indigo-500/5 border border-white/10 rounded-2xl max-w-md mx-auto">
                  <p className="text-xs uppercase text-slate-400 tracking-wider font-bold">Estimated Annual Revenue Added</p>
                  <span className="text-4xl sm:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 tracking-tight font-mono block mt-2">
                    ${calculatedValue?.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    Calculated with 20% conversion bump & automated 24/7 SMS/WhatsApp follow-ups
                  </span>
                </div>

                {/* Save Opportunity Email Box */}
                {!savedToDb ? (
                  <div className="max-w-md mx-auto space-y-3">
                    <p className="text-xs text-slate-400">
                      Enter your email to save this calculation & view our live pipeline dashboard simulation:
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="yourname@company.com"
                          className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                        />
                      </div>
                      <button
                        onClick={submitFunnel}
                        disabled={isSubmitting || !email}
                        className="px-5 py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            Save Report
                            <Send className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl max-w-md mx-auto text-xs text-emerald-400 font-semibold flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Report successfully saved to Userspark dashboard database!
                  </motion.div>
                )}

                {/* Next Steps Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-white/5 max-w-lg mx-auto">
                  <button
                    onClick={onOpenBooking}
                    className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/25 transition-all cursor-pointer group"
                  >
                    Book Your Demo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={handleReset}
                    className="w-full sm:w-auto px-5 py-3.5 bg-transparent hover:bg-white/5 border border-white/10 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all cursor-pointer"
                  >
                    Restart Assessment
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
