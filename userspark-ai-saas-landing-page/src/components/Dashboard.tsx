"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Phone,
  MessageSquare,
  Calendar,
  DollarSign,
  TrendingUp,
  User,
  Clock,
  Sparkles,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"bookings" | "funnel" | "logs">("bookings");
  const [realBookings, setRealBookings] = useState<any[]>([]);
  const [realFunnel, setRealFunnel] = useState<any[]>([]);
  const [stats, setStats] = useState({
    bookingCount: 0,
    funnelCount: 0,
    totalValue: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch Bookings
      const bookingsRes = await fetch("/api/bookings");
      const bookingsData = await bookingsRes.json();
      
      // Fetch Funnel
      const funnelRes = await fetch("/api/funnel");
      const funnelData = await funnelRes.json();

      if (bookingsData.success) {
        setRealBookings(bookingsData.bookings || []);
      }
      if (funnelData.success) {
        setRealFunnel(funnelData.submissions || []);
        setStats({
          bookingCount: bookingsData.bookings?.length || 0,
          funnelCount: funnelData.stats?.count || 0,
          totalValue: funnelData.stats?.totalValue || 0,
        });
      }
    } catch (e) {
      console.error("Error loading dashboard live statistics:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Standard fallback fake records if database is fresh
  const fallbackBookings = [
    { id: "f1", name: "David Peterson", company: "Apex Roofing", bookingDate: "Thursday", bookingTime: "2:00 PM", phone: "555-0199", notes: "Needs urgent SMS follow up" },
    { id: "f2", name: "Sarah Lin", company: "Modern Spaces Real Estate", bookingDate: "Friday", bookingTime: "11:00 AM", phone: "555-0144", notes: "Wants WhatsApp API integration" },
    { id: "f3", name: "Dr. Ryan Vance", company: "Elite Dental Care", bookingDate: "Monday", bookingTime: "4:30 PM", phone: "555-0182", notes: "Misses many late-night inbound calls" },
  ];

  const fallbackFunnel = [
    { id: "ff1", businessType: "Roofing", leadVolume: "200-500", biggestProblem: "Missed calls", calculatedValue: 126000, createdAt: new Date().toISOString() },
    { id: "ff2", businessType: "Agency", leadVolume: "50-200", biggestProblem: "No follow-up", calculatedValue: 90000, createdAt: new Date().toISOString() },
    { id: "ff3", businessType: "Dental", leadVolume: "500+", biggestProblem: "Low conversions", calculatedValue: 450000, createdAt: new Date().toISOString() },
  ];

  const simulatedLogs = [
    { time: "Just now", type: "WhatsApp", msg: "Jessica matched customer schedule and booked Marcus for Friday 10 AM." },
    { time: "2m ago", type: "Inbound Call", msg: "Voice Agent Jessica qualified Apex Roofing. Budget: $10k+. Transferred call." },
    { time: "5m ago", type: "SMS Text", msg: "Lead Sarah submitted address. Jessica updated Salesforce CRM record with status 'Qualified'." },
    { time: "12m ago", type: "Web Widget", msg: "Answered FAQ on HIPAA compliance for Dental Lead Vance in 1.4 seconds." },
  ];

  const bookingsToShow = realBookings.length > 0 ? realBookings : fallbackBookings;
  const funnelToShow = realFunnel.length > 0 ? realFunnel : fallbackFunnel;

  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[90%] bg-gradient-to-tr from-purple-900/5 to-indigo-900/5 pointer-events-none blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full inline-flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            Live Platform Preview
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            See the Magic. Inspect Your Real-Time Funnel.
          </h2>
          <p className="mt-4 text-base text-slate-400 font-light">
            Here is a live simulation of the Userspark SaaS Dashboard. Submit information on the chatbot above or book a demo, and watch the database react instantly.
          </p>
        </div>

        {/* Dashboard Frame (Glassmorphism layout) */}
        <div className="bg-slate-900/40 border border-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Top Bar / Header of Fake App */}
          <div className="bg-slate-950/80 px-6 py-4 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Fake logo */}
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                U
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white">Userspark Workspace</span>
                  <span className="bg-emerald-500/15 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Production</span>
                </div>
                <p className="text-[10px] text-slate-400">Connected database: 127.0.0.1 (PostgreSQL)</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={fetchDashboardData}
                disabled={loading}
                className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-white/5 flex items-center gap-1.5 text-xs transition-all cursor-pointer"
                title="Refresh Live DB Data"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                Sync DB
              </button>
              <div className="h-6 w-px bg-white/10" />
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                Jessica Status: <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live
              </span>
            </div>
          </div>

          {/* Aggregate Row */}
          <div className="grid grid-cols-2 lg:grid-cols-5 border-b border-white/10">
            
            {/* STAT 1: Calls */}
            <div className="p-4 sm:p-6 border-r border-b lg:border-b-0 border-white/10 text-left">
              <div className="flex items-center justify-between text-slate-400 mb-1.5">
                <span className="text-xs font-semibold">Total Calls</span>
                <Phone className="w-4 h-4 text-purple-400" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-white font-mono">2,841</p>
              <p className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +14.2% today
              </p>
            </div>

            {/* STAT 2: Messages */}
            <div className="p-4 sm:p-6 border-r border-b lg:border-b-0 border-white/10 text-left">
              <div className="flex items-center justify-between text-slate-400 mb-1.5">
                <span className="text-xs font-semibold">Conversations</span>
                <MessageSquare className="w-4 h-4 text-indigo-400" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-white font-mono">
                {12430 + stats.funnelCount * 3}
              </p>
              <p className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +28.5% automated
              </p>
            </div>

            {/* STAT 3: Appointments */}
            <div className="p-4 sm:p-6 border-r border-b lg:border-b-0 border-white/10 text-left">
              <div className="flex items-center justify-between text-slate-400 mb-1.5">
                <span className="text-xs font-semibold">Bookings (Real DB)</span>
                <Calendar className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-white font-mono">
                {28 + stats.bookingCount}
              </p>
              <p className="text-[10px] text-purple-400 mt-1 font-semibold">
                {stats.bookingCount} dynamic entries
              </p>
            </div>

            {/* STAT 4: Conversion Rate */}
            <div className="p-4 sm:p-6 border-r border-white/10 text-left">
              <div className="flex items-center justify-between text-slate-400 mb-1.5">
                <span className="text-xs font-semibold">AI Conv. Rate</span>
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-white font-mono">28.4%</p>
              <p className="text-[10px] text-slate-400 mt-1">Industry avg: 4.8%</p>
            </div>

            {/* STAT 5: Revenue Created */}
            <div className="p-4 sm:p-6 text-left col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between text-slate-400 mb-1.5">
                <span className="text-xs font-semibold">Opportunity Pipeline</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">
                ${(2600000 + stats.totalValue).toLocaleString()}
              </p>
              <p className="text-[10px] text-emerald-400 font-semibold mt-1">
                Real db tracked: ${(stats.totalValue).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Workspace Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: Navigation Tabs */}
            <div className="lg:col-span-3 bg-slate-950/40 p-4 border-r border-white/10 space-y-1">
              <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 px-3 block mb-3">Live DB Tables</span>
              
              <button
                onClick={() => setActiveTab("bookings")}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "bookings"
                    ? "bg-purple-600/15 border border-purple-500/30 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span>Booked Demos ({bookingsToShow.length})</span>
                </div>
                {realBookings.length > 0 && (
                  <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("funnel")}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "funnel"
                    ? "bg-purple-600/15 border border-purple-500/30 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Funnel Analysis ({funnelToShow.length})</span>
                </div>
                {realFunnel.length > 0 && (
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("logs")}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "logs"
                    ? "bg-purple-600/15 border border-purple-500/30 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span>Jessica Chat Logs</span>
                </div>
              </button>
            </div>

            {/* Right Column: Dynamic Data Feed */}
            <div className="lg:col-span-9 p-4 sm:p-6 bg-slate-900/20">
              <AnimatePresence mode="wait">
                
                {/* TAB 1: BOOKINGS */}
                {activeTab === "bookings" && (
                  <motion.div
                    key="bookings-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Live Calendar Demo Leads</h4>
                        <p className="text-xs text-slate-400 font-light">Prospects who booked a demo on Userspark</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 font-mono font-bold">
                        Table: bookings
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-white/5 text-slate-400 font-medium">
                            <th className="py-3 px-2">Prospect</th>
                            <th className="py-3 px-2">Company</th>
                            <th className="py-3 px-2">Scheduled Date/Time</th>
                            <th className="py-3 px-2">Contact Info</th>
                            <th className="py-3 px-2 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {bookingsToShow.map((booking, idx) => (
                            <tr key={booking.id || idx} className="hover:bg-white/5 transition-colors">
                              <td className="py-3 px-2 font-semibold text-white flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[10px]">
                                  {booking.name?.charAt(0)}
                                </div>
                                {booking.name}
                              </td>
                              <td className="py-3 px-2 text-slate-300 font-light">{booking.company || "N/A"}</td>
                              <td className="py-3 px-2 text-slate-300 font-mono font-light">
                                <span className="text-purple-400 font-bold">{booking.bookingDate}</span> @ {booking.bookingTime}
                              </td>
                              <td className="py-3 px-2 font-mono text-slate-400 text-[11px] font-light">
                                {booking.email} {booking.phone ? `| ${booking.phone}` : ""}
                              </td>
                              <td className="py-3 px-2 text-right">
                                <span className="bg-emerald-500/15 text-emerald-400 text-[9px] font-semibold px-2 py-0.5 rounded-full">
                                  Qualified & Scheduled
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: FUNNEL SUBMISSIONS */}
                {activeTab === "funnel" && (
                  <motion.div
                    key="funnel-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Jessica AI Funnel Interactions</h4>
                        <p className="text-xs text-slate-400 font-light">Computed business data from our multi-step funnel</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 font-mono font-bold">
                        Table: funnel_submissions
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-white/5 text-slate-400 font-medium">
                            <th className="py-3 px-2">Industry</th>
                            <th className="py-3 px-2">Monthly Leads</th>
                            <th className="py-3 px-2">Main Problem</th>
                            <th className="py-3 px-2">Prospect Email</th>
                            <th className="py-3 px-2 text-right">Estimated Opp. Value</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {funnelToShow.map((sub, idx) => (
                            <tr key={sub.id || idx} className="hover:bg-white/5 transition-colors">
                              <td className="py-3 px-2 font-semibold text-white flex items-center gap-1.5">
                                <span className="text-base">
                                  {sub.businessType === "Roofing" && "🏠"}
                                  {sub.businessType === "Real Estate" && "🏢"}
                                  {sub.businessType === "Dental" && "🦷"}
                                  {sub.businessType === "Agency" && "🚀"}
                                  {sub.businessType === "Other" && "💼"}
                                </span>
                                {sub.businessType}
                              </td>
                              <td className="py-3 px-2 text-slate-300 font-mono font-light">{sub.leadVolume} leads</td>
                              <td className="py-3 px-2 text-slate-400 font-light text-slate-300">{sub.biggestProblem}</td>
                              <td className="py-3 px-2 font-mono text-[11px] text-slate-400 font-light">
                                {sub.email || "Anonymous Visitor"}
                              </td>
                              <td className="py-3 px-2 text-right font-mono font-bold text-emerald-400">
                                ${sub.calculatedValue?.toLocaleString() || sub.calculated_value?.toLocaleString() || "120,000"} / yr
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: CHAT LOGS */}
                {activeTab === "logs" && (
                  <motion.div
                    key="logs-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Autonomous Agent Stream</h4>
                        <p className="text-xs text-slate-400 font-light">Real-time background tasks processed by Jessica AI</p>
                      </div>
                      <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono font-bold">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                        WebSocket Connected
                      </span>
                    </div>

                    <div className="space-y-3 pt-2">
                      {simulatedLogs.map((log, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-slate-950/40 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                          <div className="mt-0.5 text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-[11px] font-bold text-white flex items-center gap-1">
                                <Sparkles className="w-3 h-3 text-purple-400" />
                                Jessica Agent ({log.type})
                              </span>
                              <span className="text-[10px] font-mono text-slate-500">{log.time}</span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed font-light">
                              {log.msg}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
