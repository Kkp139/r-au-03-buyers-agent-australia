"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { ShieldCheck, Phone, ArrowRight, Star, MapPin, Clock, TrendingDown, Search } from "lucide-react";

function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * to));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { to: 14, suffix: "+", prefix: "", label: "Years Experience" },
  { to: 620, suffix: "+", prefix: "", label: "Properties Secured" },
  { to: 94, suffix: "%", prefix: "", label: "Below Asking Price" },
  { to: 38, suffix: "%", prefix: "", label: "Off-Market Deals" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#071a10] overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#05603540_0%,_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#0f2d1c30_0%,_transparent_60%)]" />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(16,185,129,0.05) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <div className="absolute top-28 left-16 w-80 h-80 bg-emerald-700/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-800/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center w-full">
        <motion.div initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" as const }}>
          <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <ShieldCheck className="w-3.5 h-3.5" /> Licensed Buyers Advocate · Melbourne
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none mb-6" style={{ fontFamily: "var(--font-display)" }}>
            We Fight For
            <span className="block bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">Your Side.</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
            Stop losing at auction. Stop overpaying. Melbourne&apos;s most trusted buyers agency — we search, evaluate, and negotiate exclusively for buyers. Your agent works against you; ours works for you.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <a href="#contact" className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-xl shadow-emerald-600/30 hover:-translate-y-0.5">
              Free Strategy Call <ArrowRight className="w-5 h-5" />
            </a>
            <a href="tel:0391234567" className="flex items-center gap-2 bg-white/8 hover:bg-white/12 border border-white/15 text-white px-6 py-3.5 rounded-xl font-bold transition-all">
              <Phone className="w-5 h-5 text-emerald-400" /> (03) 9123 4567
            </a>
          </div>
          <div className="flex flex-wrap gap-5">
            {[
              { icon: Search, text: "Access off-market listings" },
              { icon: TrendingDown, text: "Avg. 7.2% below asking" },
              { icon: ShieldCheck, text: "100% buyer-exclusive" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-slate-400 text-sm">
                <Icon className="w-4 h-4 text-emerald-400 flex-shrink-0" /> {text}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" as const }}
          className="hidden lg:flex flex-col gap-5">
          <div className="bg-white/6 border border-white/10 rounded-3xl p-6">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-5">Agency Performance</p>
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ to, suffix, prefix, label }) => (
                <div key={label} className="bg-white/5 rounded-2xl p-4 border border-white/8">
                  <p className="text-3xl font-black text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>
                    <Counter to={to} suffix={suffix} prefix={prefix ?? ""} />
                  </p>
                  <p className="text-slate-400 text-xs font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/6 border border-white/10 rounded-2xl p-5">
              <MapPin className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-white font-bold text-sm">Suite 4, 200 Queen St</p>
              <p className="text-slate-400 text-xs mt-0.5">Melbourne CBD VIC 3000</p>
            </div>
            <div className="bg-white/6 border border-white/10 rounded-2xl p-5">
              <Clock className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-white font-bold text-sm">Mon–Fri 8am–6pm</p>
              <p className="text-slate-400 text-xs mt-0.5">Saturday by appointment</p>
            </div>
          </div>
          <div className="bg-white/6 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["B","S","C","R"].map((c, i) => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-[#071a10] bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-black" style={{ fontFamily: "var(--font-display)" }}>{c}</div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">{[...Array(5)].map((_,i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-white font-bold text-sm">4.9 · 280+ Google reviews</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,48 C240,72 480,16 720,40 C960,64 1200,8 1440,32 L1440,56 L0,56 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
