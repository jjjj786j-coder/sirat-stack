import { useState, useEffect } from "react";
import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function LaptopMockup() {
  const [logStep, setLogStep] = useState(0);

  // Live simulation loop for console logs
  useEffect(() => {
    const intervals = [1200, 1400, 1600, 1400, 4500]; // Duration to wait on each step
    let timer: ReturnType<typeof setTimeout>;

    const runSimulation = () => {
      setLogStep((prev) => {
        const next = prev < 4 ? prev + 1 : 0;
        timer = setTimeout(runSimulation, intervals[next]);
        return next;
      });
    };

    timer = setTimeout(runSimulation, intervals[0]);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Browser Mockup Frame */}
      <div className="browser-frame panel-shadow bg-white transition-colors duration-200 select-none">
        
        {/* Browser Top Bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400 shrink-0"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shrink-0"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0"></span>
          
          <div className="ml-3 flex-1 min-w-0 bg-white rounded-md px-3 py-1 text-[11px] text-slate-400 border border-slate-200/60 truncate font-mono">
            <span className="inline-flex items-center gap-1.5">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              siratstack.dev/security-shield
            </span>
          </div>
          
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-brand-700 bg-brand-100 px-2 py-0.5 rounded-md shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500"></span>SS
          </span>
        </div>

        {/* Browser Window Body */}
        <div className="p-5 bg-white font-sans text-slate-800 relative min-h-[220px] overflow-hidden">
          {/* Radar Scanning Line */}
          <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-brand-400 to-transparent top-0 animate-scanner pointer-events-none z-20"></div>

          {/* Console Header */}
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-brand-500 animate-ping"></div>
              <span className="text-xs font-bold text-slate-900 tracking-tight">Active Firewall Protection</span>
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">V5.2.0</span>
          </div>

          {/* Audit Logs Console */}
          <div className="space-y-2.5 font-mono text-[11px] leading-relaxed relative z-10">
            
            {/* Step 0: Initializing */}
            <div className="flex items-start gap-2 text-slate-400">
              <span className="text-slate-300 shrink-0">[10:04:10]</span>
              <span>Initializing Sirat Stack Security Agent...</span>
            </div>

            {/* Step 1: CORS passed */}
            {logStep >= 1 && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 text-slate-500"
              >
                <span className="text-slate-300 shrink-0">[10:04:12]</span>
                <span>GET /api/v1/auth/session - CORS validation passed</span>
              </motion.div>
            )}

            {/* Step 2: SQLMap Blocked Warning Card */}
            {logStep >= 2 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className="flex items-start gap-2 border border-red-100 bg-red-50/50 p-2.5 rounded-lg text-red-700 font-semibold shadow-inner"
              >
                <ShieldAlert className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <div className="text-[10px] font-bold uppercase text-red-800 tracking-wide">Threat Terminated</div>
                  <span>SQLMap Payload Blocked: OR 1=1 UNION SELECT</span>
                </div>
              </motion.div>
            )}

            {/* Step 3: XSS Purified */}
            {logStep >= 3 && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 text-slate-500"
              >
                <span className="text-slate-300 shrink-0">[10:04:13]</span>
                <span>Sanitizing input bio - XSS PURIFICATION OK</span>
              </motion.div>
            )}

            {/* Step 4: AES Encryption Card */}
            {logStep >= 4 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className="flex items-start gap-2 border border-brand-100 bg-brand-50/40 p-2.5 rounded-lg text-slate-800 font-semibold shadow-inner"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-bold uppercase text-brand-700 tracking-wide">Shield Engaged</div>
                  <span>Payload encrypted client-side via AES-256-GCM.</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Card Left: Shamir Key (bobbing motion) */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="hidden md:block absolute -bottom-8 -left-6 w-[240px]"
      >
        <motion.div 
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="glass panel-shadow rounded-2xl p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            <span className="text-xs font-bold text-slate-900">Zero-Knowledge Cryptography</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-normal">
            Decrypting credentials directly in memory. Data never leaves the browser in plaintext.
          </p>
        </motion.div>
      </motion.div>

      {/* Floating Card Right: Secure Stats (bobbing motion opposite phase) */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="hidden md:block absolute -top-8 -right-8"
      >
        <motion.div 
          animate={{ y: [-4, 2, -4] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="glass panel-shadow rounded-2xl px-4 py-3 flex items-center gap-3"
        >
          <div className="h-9 w-9 rounded-xl bg-ink flex items-center justify-center text-lime2">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Security Rating</p>
            <p className="text-sm font-black text-ink">A+ Grade Audited</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}