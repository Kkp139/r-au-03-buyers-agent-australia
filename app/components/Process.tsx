"use client";
import { motion } from "framer-motion";
import { PhoneCall, Target, Search, Gavel, Key } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Free Strategy Session",
    desc: "A 30-minute call to understand your goals, budget, preferred suburbs, and timeline. We explain exactly how we work, our fee structure, and whether we are the right fit for your situation.",
    color: "text-emerald-600",
    bg: "bg-emerald-600",
  },
  {
    icon: Target,
    step: "02",
    title: "Brief & Engagement",
    desc: "We formalise your property brief and sign our exclusive buyer advocacy agreement. This locks us in to represent only you — legally prohibited from representing any seller during your search.",
    color: "text-blue-600",
    bg: "bg-blue-600",
  },
  {
    icon: Search,
    step: "03",
    title: "Search & Shortlist",
    desc: "We tap our off-market network, attend inspections, and filter out unsuitable properties — presenting you with only the best options that match your brief. Typically 2–4 properties per week.",
    color: "text-violet-600",
    bg: "bg-violet-600",
  },
  {
    icon: Gavel,
    step: "04",
    title: "Due Diligence & Negotiate",
    desc: "Once we find the right property, we conduct full due diligence and negotiate the price and terms using our market data, agent relationships, and proven negotiation frameworks.",
    color: "text-amber-600",
    bg: "bg-amber-600",
  },
  {
    icon: Key,
    step: "05",
    title: "Contract to Keys",
    desc: "We guide you through contract signing, co-ordinate your conveyancer, building inspector, and bank, and attend the final inspection — all the way to settlement day.",
    color: "text-rose-600",
    bg: "bg-rose-600",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-[#071a10] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#05603520_0%,_transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">How It Works</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Your Path to the Right Property</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">A structured 5-step process from brief to keys — transparent, proven, and 100% focused on your outcome.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {steps.map(({ icon: Icon, step, title, desc, bg }, i) => (
            <motion.div key={step} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/8 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center shadow-lg flex-shrink-0`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-black text-white/15" style={{ fontFamily: "var(--font-display)" }}>{step}</span>
              </div>
              <h3 className="text-white font-bold text-sm mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
