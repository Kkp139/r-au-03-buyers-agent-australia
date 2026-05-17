"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, CheckCircle, Phone, Mail, Clock, MapPin, TrendingDown } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="py-24 bg-[#071a10]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_480px] gap-14 items-start">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}>
            <span className="inline-block bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Free Strategy Call</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Stop Losing.
              <span className="block bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">Start Winning.</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">Book your free 30-minute strategy call. We will assess your brief, explain what is realistically achievable in your target suburb, and tell you exactly how we can help — no sales pressure, no obligation.</p>
            <div className="space-y-5 mb-10">
              {[
                { icon: Phone, label: "Call Us", value: "(03) 9123 4567", href: "tel:0391234567" },
                { icon: Mail, label: "Email", value: "hello@bidshield.com.au", href: "mailto:hello@bidshield.com.au" },
                { icon: MapPin, label: "Office", value: "Suite 4, 200 Queen St, Melbourne CBD", href: "#" },
                { icon: Clock, label: "Hours", value: "Mon–Fri 8am–6pm · Sat by appt", href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600 group-hover:border-emerald-500 transition-colors">
                    <Icon className="w-5 h-5 text-emerald-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">{label}</p>
                    <p className="text-white font-semibold text-sm">{value}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-1"><TrendingDown className="w-4 h-4 text-emerald-400" /><p className="text-emerald-300 font-bold text-sm">Average Client Saving: $61,400</p></div>
              <p className="text-slate-400 text-sm">Our fee is typically 1–1.5% of purchase price. Our average saving is $61,400. The numbers speak for themselves.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}>
            {submitted ? (
              <div className="bg-white/5 border border-emerald-500/30 rounded-3xl p-10 text-center">
                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5"><CheckCircle className="w-8 h-8 text-white" /></div>
                <h3 className="text-white font-black text-xl mb-2" style={{ fontFamily: "var(--font-display)" }}>You are booked in!</h3>
                <p className="text-slate-400">We will call you within 2 hours during business hours to confirm your strategy session time.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white/5 border border-white/10 rounded-3xl p-7 space-y-4">
                <h3 className="text-white font-black text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}><ShieldCheck className="w-5 h-5 text-emerald-400 inline mr-2" />Book Your Free Strategy Call</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">First Name *</label>
                    <input required type="text" placeholder="Ben" className="w-full bg-white/8 border border-white/15 focus:border-emerald-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Last Name *</label>
                    <input required type="text" placeholder="Thompson" className="w-full bg-white/8 border border-white/15 focus:border-emerald-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Phone *</label>
                  <input required type="tel" placeholder="04xx xxx xxx" className="w-full bg-white/8 border border-white/15 focus:border-emerald-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Budget Range</label>
                  <select className="w-full bg-white/8 border border-white/15 focus:border-emerald-500/60 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                    <option>Under $700K</option>
                    <option>$700K – $1M</option>
                    <option>$1M – $1.5M</option>
                    <option>$1.5M – $2.5M</option>
                    <option>$2.5M+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">I Am Looking To...</label>
                  <select className="w-full bg-white/8 border border-white/15 focus:border-emerald-500/60 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                    <option>Buy a home to live in</option>
                    <option>Buy an investment property</option>
                    <option>Buy via SMSF</option>
                    <option>Bidding service only (auction/negotiation)</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Target Suburbs (optional)</label>
                  <input type="text" placeholder="e.g. Fitzroy, Carlton, Northcote" className="w-full bg-white/8 border border-white/15 focus:border-emerald-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-emerald-600/30 hover:-translate-y-0.5">
                  <ShieldCheck className="w-5 h-5" /> Book My Free Strategy Call
                </button>
                <p className="text-center text-slate-500 text-xs">Or call: <a href="tel:0391234567" className="text-emerald-400 hover:underline font-semibold">(03) 9123 4567</a></p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
