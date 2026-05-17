"use client";
import { motion } from "framer-motion";
import { TrendingDown, MapPin, Home, DollarSign } from "lucide-react";

const results = [
  {
    address: "14 Argyle St, Fitzroy North",
    type: "3-bed terrace",
    askingPrice: "$1,420,000",
    securingPrice: "$1,287,000",
    saving: "$133,000 below asking",
    savingPct: "9.4% below",
    how: "Off-market — never publicly listed",
    suburb: "Fitzroy North VIC",
    gradient: "from-emerald-50 to-green-50",
    border: "border-emerald-200",
  },
  {
    address: "8/42 Wellington Pde, East Melbourne",
    type: "2-bed apartment",
    askingPrice: "$980,000",
    securingPrice: "$903,000",
    saving: "$77,000 below reserve",
    savingPct: "7.9% below",
    how: "Post-auction private negotiation",
    suburb: "East Melbourne VIC",
    gradient: "from-blue-50 to-indigo-50",
    border: "border-blue-200",
  },
  {
    address: "22 Raleigh St, Windsor",
    type: "Investment house",
    askingPrice: "$1,150,000",
    securingPrice: "$1,072,500",
    saving: "$77,500 below asking",
    savingPct: "6.7% below",
    how: "Pre-auction private purchase",
    suburb: "Windsor VIC",
    gradient: "from-violet-50 to-purple-50",
    border: "border-violet-200",
  },
];

export default function Results() {
  return (
    <section id="results" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Recent Results</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>What We Save Our Clients</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Our fee pays for itself many times over. Here are three recent examples of what expert negotiation achieves.</p>
        </motion.div>
        <div className="grid lg:grid-cols-3 gap-6">
          {results.map(({ address, type, askingPrice, securingPrice, saving, savingPct, how, suburb, gradient, border }, i) => (
            <motion.div key={address} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className={`bg-gradient-to-br ${gradient} border ${border} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-slate-900 font-black text-base" style={{ fontFamily: "var(--font-display)" }}>{address}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <p className="text-slate-400 text-xs">{suburb}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full flex-shrink-0 ml-2">
                  <Home className="w-3 h-3" /> {type}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/70 rounded-xl p-3">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wide mb-0.5">Asking</p>
                  <p className="text-slate-700 font-bold text-sm line-through">{askingPrice}</p>
                </div>
                <div className="bg-emerald-600 rounded-xl p-3">
                  <p className="text-emerald-200 text-[10px] font-bold uppercase tracking-wide mb-0.5">We Paid</p>
                  <p className="text-white font-black text-sm">{securingPrice}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/70 rounded-xl px-3 py-2.5 mb-3">
                <TrendingDown className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <div>
                  <p className="text-emerald-700 font-black text-sm">{saving}</p>
                  <p className="text-emerald-600 text-xs font-bold">{savingPct}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-medium">{how}</span>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-slate-400 text-sm mt-8">Average saving across 620+ completed purchases: <span className="text-emerald-600 font-black">$61,400 per property</span></p>
      </div>
    </section>
  );
}
