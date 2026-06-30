"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Play, Sparkles, CheckCircle2, MessageSquare, Bot, ArrowRight, Star, Send } from "lucide-react";
import { useState, useEffect } from "react";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  // Option B: Real-time chat simulation with interactive click options
  // This lets the user simulate being a client and click replies to get interactive Jessica responses instantly!
  const [activeSegment, setActiveSegment] = useState<"roofing" | "agency" | "dental">("roofing");
  const [userChatClicked, setUserChatClicked] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ sender: "jessica" | "user" | "system"; text: string; sub?: string }>>([
    {
      sender: "jessica",
      text: "Hi 👋 I'm Jessica, your AI employee from Userspark. I can handle calls, qualify leads, and book appointments 24/7. Which channel is your biggest focus today?",
    }
  ]);

  const [isTyping, setIsJessicaTyping] = useState(false);

  const simulateJessicaReply = (userText: string, replyText: string, systemText?: string) => {
    setUserChatClicked(true);
    // Add user text
    setChatHistory(prev => [...prev, { sender: "user", text: userText }]);
    setIsJessicaTyping(true);

    setTimeout(() => {
      setIsJessicaTyping(false);
      setChatHistory(prev => [...prev, { sender: "jessica", text: replyText }]);
      
      if (systemText) {
        setTimeout(() => {
          setChatHistory(prev => [...prev, { sender: "system", text: systemText }]);
        }, 1000);
      }
    }, 1500);
  };

  // Change focus industry sets corresponding starting dialogues
  const changeFocus = (segment: "roofing" | "agency" | "dental") => {
    setActiveSegment(segment);
    setUserChatClicked(false);
    if (segment === "roofing") {
      setChatHistory([
        {
          sender: "jessica",
          text: "Hi 👋 I'm Jessica, your AI employee from Userspark. I see you are in Roofing! What is your biggest challenge with leads?",
        }
      ]);
    } else if (segment === "agency") {
      setChatHistory([
        {
          sender: "jessica",
          text: "Hello! Jessica here. Marketing agencies get high volumes of cold web traffic. Do you need automated qualification or CRM sync?",
        }
      ]);
    } else {
      setChatHistory([
        {
          sender: "jessica",
          text: "Welcome! Jessica here. For Dental clinics, I handle late-night call overflow and instantly text back. Shall we book a demo?",
        }
      ]);
    }
  };

  const handleSeeHowItWorksClick = () => {
    const target = document.querySelector("#how-it-works");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative min-h-screen pt-28 sm:pt-36 pb-20 sm:pb-24 overflow-hidden flex items-center justify-center bg-slate-950">
      {/* Background Gradients and Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none" />
        <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[60%] h-[40%] rounded-full bg-purple-500/5 blur-[160px] pointer-events-none" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Copy and Actions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mx-auto lg:mx-0"
            >
              <Sparkles className="w-4 h-4 text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
              <span>Next-Gen Conversation Automation</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3.5xl sm:text-5xl lg:text-6.5xl font-extrabold tracking-tight text-white leading-[1.1] font-sans"
            >
              Your AI Employee That{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
                Never Misses
              </span>{" "}
              A Lead
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Userspark helps businesses automate conversations, qualify leads, and book appointments 24/7 using AI.
            </motion.p>

            {/* Segment switch buttons to let user feel active option B control */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <span className="text-xs text-slate-400 uppercase font-mono tracking-wider w-full lg:w-auto text-center lg:text-left mb-1 lg:mb-0 lg:mr-2">
                Simulate Industry:
              </span>
              <button
                onClick={() => changeFocus("roofing")}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                  activeSegment === "roofing"
                    ? "bg-purple-600/20 border-purple-400 text-white"
                    : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-white"
                }`}
              >
                🏠 Roofing Home Service
              </button>
              <button
                onClick={() => changeFocus("agency")}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                  activeSegment === "agency"
                    ? "bg-purple-600/20 border-purple-400 text-white"
                    : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-white"
                }`}
              >
                🚀 B2B Marketing Agency
              </button>
              <button
                onClick={() => changeFocus("dental")}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                  activeSegment === "dental"
                    ? "bg-purple-600/20 border-purple-400 text-white"
                    : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-white"
                }`}
              >
                🦷 Dental/Medical Care
              </button>
            </div>

            {/* Buttons / CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-2xl shadow-xl shadow-purple-900/30 hover:shadow-purple-700/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <Calendar className="w-5 h-5 text-purple-200 group-hover:scale-110 transition-transform" />
                Book Free Demo
                <ArrowRight className="w-4 h-4 text-purple-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleSeeHowItWorksClick}
                className="w-full sm:w-auto px-8 py-4 bg-slate-900/80 hover:bg-slate-900 text-slate-300 hover:text-white border border-white/10 rounded-2xl font-semibold active:scale-[0.98] hover:border-indigo-500/40 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-indigo-400" />
                See How It Works
              </button>
            </div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-slate-400 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-1.5">
                <div className="flex -space-x-2">
                  <span className="w-6 h-6 rounded-full bg-purple-600 border-2 border-slate-950 flex items-center justify-center text-[8px] text-white font-bold">JD</span>
                  <span className="w-6 h-6 rounded-full bg-indigo-600 border-2 border-slate-950 flex items-center justify-center text-[8px] text-white font-bold">MK</span>
                  <span className="w-6 h-6 rounded-full bg-cyan-600 border-2 border-slate-950 flex items-center justify-center text-[8px] text-white font-bold">SA</span>
                </div>
                <div className="flex flex-col items-start pl-1 text-left">
                  <div className="flex text-amber-400">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                  <span className="text-slate-400 text-xs font-semibold">Trusted by 250+ companies</span>
                </div>
              </div>
              <div className="h-4 w-px bg-white/10 hidden sm:block" />
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Zero complex setup required</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Option B Highly Interactive Simulator */}
          <div className="lg:col-span-5 relative w-full">
            
            {/* Background glowing circle for assistant */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 rounded-3xl filter blur-2xl pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl border border-white/10 bg-slate-900/20 backdrop-blur-xl p-4 sm:p-6 shadow-2xl shadow-purple-950/20 overflow-hidden"
            >
              
              {/* Device Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/5 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20">
                      <Bot className="w-5 h-5 text-purple-200" />
                    </div>
                    {/* Active pulse */}
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-950 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5">
                      Jessica
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold uppercase tracking-wider">AI Assistant</span>
                    </h3>
                    <p className="text-[10px] text-slate-400">Response time: &lt; 2 seconds</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Simulator</span>
                </div>
              </div>

              {/* Chat Conversation Box */}
              <div className="space-y-4 min-h-[300px] max-h-[360px] overflow-y-auto flex flex-col justify-between pr-1">
                
                {/* Chat Stream */}
                <div className="space-y-3">
                  {chatHistory.map((chat, idx) => {
                    if (chat.sender === "jessica") {
                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-start gap-2"
                        >
                          <div className="w-6 h-6 rounded-full bg-indigo-600/80 flex items-center justify-center text-[9px] font-bold text-white mt-1 shrink-0">
                            JS
                          </div>
                          <div className="bg-slate-950/80 border border-white/5 rounded-2xl rounded-tl-none p-3 max-w-[85%] text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                            {chat.text}
                          </div>
                        </motion.div>
                      );
                    } else if (chat.sender === "user") {
                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex justify-end gap-2"
                        >
                          <div className="bg-purple-600 text-white rounded-2xl rounded-tr-none p-3 max-w-[85%] text-xs sm:text-sm shadow-md">
                            {chat.text}
                          </div>
                          <div className="w-6 h-6 rounded-full bg-purple-700 flex items-center justify-center text-[9px] font-bold text-white mt-1 shrink-0">
                            Me
                          </div>
                        </motion.div>
                      );
                    } else {
                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2"
                        >
                          <div className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                          <div className="text-left">
                            <h4 className="text-[11px] font-bold text-emerald-300">Live Booking Created</h4>
                            <p className="text-[10px] text-slate-400">{chat.text}</p>
                          </div>
                        </motion.div>
                      );
                    }
                  })}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full bg-indigo-600/80 flex items-center justify-center text-[9px] font-bold text-white mt-1">
                        JS
                      </div>
                      <div className="bg-slate-950/80 border border-white/5 rounded-2xl rounded-tl-none p-3 text-xs text-slate-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Option B: Clickable interactive options shown to the visitor! */}
                {!userChatClicked && !isTyping && (
                  <div className="space-y-2 pt-4 border-t border-white/5">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">
                      Choose your simulated response:
                    </p>
                    
                    {activeSegment === "roofing" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          onClick={() => simulateJessicaReply(
                            "We miss calls when we are busy on the roofs.",
                            "Oh, that is extremely common! Jessica's instant text-back feature triggers inside 3 seconds when a call is missed, keeping the lead on the line. Let's schedule a demo this week to set this up for you!",
                            "Vance Roofing demo scheduled automatically for Thursday @ 2 PM"
                          )}
                          className="px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-white/5 rounded-xl text-left text-xs text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                        >
                          <span>Missed calls overflow</span>
                          <Send className="w-3 h-3 text-purple-400" />
                        </button>
                        <button
                          onClick={() => simulateJessicaReply(
                            "We want to qualify residential vs commercial leads.",
                            "Easy! Jessica asks customized qualification questions (roof type, budget, address) and syncs it directly to your CRM before the live demo. Shall we schedule a brief walk-through?",
                            "Vance Roofing demo scheduled automatically for Thursday @ 2 PM"
                          )}
                          className="px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-white/5 rounded-xl text-left text-xs text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                        >
                          <span>Qualify leads first</span>
                          <Send className="w-3 h-3 text-purple-400" />
                        </button>
                      </div>
                    )}

                    {activeSegment === "agency" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          onClick={() => simulateJessicaReply(
                            "We send cold traffic. Need high-converting widgets.",
                            "Agencies love Userspark! Putting Jessica on landing pages boosts conversion from 3% to 28% by qualifying visitors and booking them directly. I'll show you agency use cases on a live call!",
                            "Sterling Digital demo scheduled automatically for Monday @ 11 AM"
                          )}
                          className="px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-white/5 rounded-xl text-left text-xs text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                        >
                          <span>Conversion widgets</span>
                          <Send className="w-3 h-3 text-purple-400" />
                        </button>
                        <button
                          onClick={() => simulateJessicaReply(
                            "We need instant integration with Salesforce/Slack.",
                            "Absolutely! Jessica writes data instantly to Salesforce, Slack, or webhooks. Let's do a 15-minute screen share to show you how.",
                            "Sterling Digital demo scheduled automatically for Monday @ 11 AM"
                          )}
                          className="px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-white/5 rounded-xl text-left text-xs text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                        >
                          <span>CRM & Slack sync</span>
                          <Send className="w-3 h-3 text-purple-400" />
                        </button>
                      </div>
                    )}

                    {activeSegment === "dental" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          onClick={() => simulateJessicaReply(
                            "Can Jessica book dental checkups directly?",
                            "Yes! Jessica integrates with your scheduling calendar. She matches patient checks, books them, and sends SMS reminders. Let's book a free demo!",
                            "Elite Dental demo scheduled automatically for Friday @ 4:30 PM"
                          )}
                          className="px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-white/5 rounded-xl text-left text-xs text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                        >
                          <span>Checkup booking</span>
                          <Send className="w-3 h-3 text-purple-400" />
                        </button>
                        <button
                          onClick={() => simulateJessicaReply(
                            "Is Jessica secure and HIPAA compliant?",
                            "Yes! We enforce SSL encryption and maintain fully compliant protocols. Let's jump on a quick demo to walk through security parameters.",
                            "Elite Dental demo scheduled automatically for Friday @ 4:30 PM"
                          )}
                          className="px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-white/5 rounded-xl text-left text-xs text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                        >
                          <span>HIPAA & security</span>
                          <Send className="w-3 h-3 text-purple-400" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Reset dialogue so visitor can play again */}
                {userChatClicked && !isTyping && (
                  <div className="pt-2 text-center">
                    <button
                      onClick={() => changeFocus(activeSegment)}
                      className="text-[10px] text-purple-400 hover:text-purple-300 font-semibold underline cursor-pointer"
                    >
                      Reset simulator conversation
                    </button>
                  </div>
                )}

              </div>
            </motion.div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 bg-slate-900 border border-white/10 rounded-2xl p-2.5 shadow-lg backdrop-blur-md z-20"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-white">95% Response Rate</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-2.5 bg-slate-900 border border-white/10 rounded-2xl p-3 shadow-lg backdrop-blur-md z-20"
            >
              <div className="w-6 h-6 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="text-left">
                <p className="text-[9px] text-slate-400 uppercase font-semibold">Saved Time</p>
                <p className="text-xs font-bold text-white">35 Hours / Week</p>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
