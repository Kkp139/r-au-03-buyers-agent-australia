"use client";
import { motion } from "framer-motion";
import { Star, Quote, TrendingDown } from "lucide-react";

const reviews = [
  { name: "Ben & Karen T.", suburb: "Fitzroy North", rating: 5, text: "We lost 6 auctions before hiring BidShield. They found us a property off-market and negotiated $133,000 below what comparable sales suggested we would pay. Best money we ever spent.", service: "Home Buyer", saving: "Saved $133,000", gradient: "from-emerald-50 to-green-50", border: "border-emerald-200" },
  { name: "Stephanie M.", suburb: "Hawthorn", rating: 5, text: "As a single buyer competing against couples and investors, I felt completely outgunned at auctions. BidShield levelled the playing field — and then some. Passed in at auction, bought it privately for $88K less.", service: "Home Buyer", saving: "Saved $88,000", gradient: "from-blue-50 to-indigo-50", border: "border-blue-200" },
  { name: "David & Lin C.", suburb: "Carlton", rating: 5, text: "We were interstate buyers who could not attend inspections in person. The team handled everything — video walkthroughs, building inspection coordination, contract review — seamlessly. Settled without once being in Melbourne.", service: "Interstate Buyer", saving: "Saved $67,500", gradient: "from-violet-50 to-purple-50", border: "border-violet-200" },
  { name: "James P.", suburb: "Windsor", rating: 5, text: "BidShield found my investment property before it was listed and structured the purchase for SMSF compliance. It cash flows from day one and is in exactly the growth corridor they identified.", service: "SMSF Investor", saving: "6.1% gross yield", gradient: "from-amber-50 to-orange-50", border: "border-amber-200" },
  { name: "Sarah L.", suburb: "South Yarra", rating: 5, text: "I had a budget of $850K in South Yarra — which everyone told me was unrealistic. BidShield found an off-market 2-bedroom that ticked every box at $827K. Impossible became possible.", service: "Tight Budget Win", saving: "Saved $23,000", gradient: "from-rose-50 to-pink-50", border: "border-rose-200" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Client Stories</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Happy Buyers, Real Savings</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}</div>
            <span className="text-slate-700 font-bold">4.9 / 5</span>
            <span className="text-slate-400 text-sm">· 280+ verified Google reviews</span>
          </div>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(({ name, suburb, rating, text, service, saving, gradient, border }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className={`bg-gradient-to-br ${gradient} border ${border} rounded-2xl p-6 relative`}>
              <Quote className="w-8 h-8 text-emerald-200 absolute top-5 right-5 opacity-50" />
              <div className="flex gap-0.5 mb-3">{[...Array(rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4 font-medium">&ldquo;{text}&rdquo;</p>
              <div className="flex items-center gap-1.5 bg-white/60 rounded-xl px-3 py-2 mb-4">
                <TrendingDown className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <p className="text-emerald-700 font-black text-xs">{saving}</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white text-sm font-black" style={{ fontFamily: "var(--font-display)" }}>{name[0]}</div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">{name}</p>
                    <p className="text-slate-400 text-xs">{suburb}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">{service}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
