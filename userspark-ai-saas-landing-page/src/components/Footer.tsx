"use client";

import { Sparkles } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <footer className="relative bg-slate-950 text-slate-400 py-16 border-t border-white/5 overflow-hidden">
      {/* Background neon dots */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-900/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          {/* Column 1: Brand & Logo */}
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-tight font-sans">
                Userspark
              </span>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed max-w-sm">
              Your autonomous AI employee that never sleeps. We build high-converting, intelligent conversation channels to capture, qualify, and book leads 24/7.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="Twitter Link" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-white/5 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 7.56 8.502 11.24H16.17l-5.214-6.817L4.99 21H1.68l7.73-8.085L1.254 2.25h6.88l4.8 6.45 5.31-6.45zM17.08 19.05h1.832L7.084 4.126H5.117L17.08 19.05z"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn Link" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-white/5 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" aria-label="GitHub Link" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-white/5 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.082.824-.26.824-.578 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Features */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Features</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light">
              <li>
                <a href="#features" onClick={(e) => handleSmoothScroll(e, "#features")} className="hover:text-white transition-colors">
                  AI Voice Agent
                </a>
              </li>
              <li>
                <a href="#features" onClick={(e) => handleSmoothScroll(e, "#features")} className="hover:text-white transition-colors">
                  WhatsApp Automation
                </a>
              </li>
              <li>
                <a href="#features" onClick={(e) => handleSmoothScroll(e, "#features")} className="hover:text-white transition-colors">
                  Calendar Syncing
                </a>
              </li>
              <li>
                <a href="#features" onClick={(e) => handleSmoothScroll(e, "#features")} className="hover:text-white transition-colors">
                  CRM Integrations
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light">
              <li>
                <a href="#solutions" onClick={(e) => handleSmoothScroll(e, "#solutions")} className="hover:text-white transition-colors">
                  Roofing Contractors
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleSmoothScroll(e, "#solutions")} className="hover:text-white transition-colors">
                  Real Estate Agents
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleSmoothScroll(e, "#solutions")} className="hover:text-white transition-colors">
                  Dental Clinics
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleSmoothScroll(e, "#solutions")} className="hover:text-white transition-colors">
                  Marketing Agencies
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">How It Works</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light">
              <li>
                <a href="#how-it-works" onClick={(e) => handleSmoothScroll(e, "#how-it-works")} className="hover:text-white transition-colors">
                  Deployment Guide
                </a>
              </li>
              <li>
                <a href="#funnel" onClick={(e) => handleSmoothScroll(e, "#funnel")} className="hover:text-white transition-colors">
                  Interactive Funnel
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(e) => handleSmoothScroll(e, "#faq")} className="hover:text-white transition-colors">
                  Frequently Asked
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => handleSmoothScroll(e, "#testimonials")} className="hover:text-white transition-colors">
                  Success Metrics
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  GDPR Compliance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  SLA Guidelines
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-slate-500">
          <div>
            &copy; {currentYear} Userspark Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Designed for premium conversion pipelines</span>
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span>Secure SSL Encryption Enabled</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
