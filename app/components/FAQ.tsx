"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "How much does a buyers agent cost?", a: "We charge either a fixed fee or a percentage of the purchase price (typically 1–1.5%), agreed upfront before we begin. There is also a small engagement retainer. Our fee is fully disclosed and tax-deductible for investment purchases. Critically — our clients average $61,400 in savings, meaning the fee pays for itself many times over." },
  { q: "Is a buyers agent worth it in Melbourne?", a: "In a competitive market like Melbourne — where properties can attract 10+ bidders and sell well above reserve — professional representation is no longer a luxury. Our clients consistently purchase below what comparable buyers pay, access properties before they list publicly, and avoid the costly mistakes that come from emotional decision-making." },
  { q: "Do you only represent buyers — never sellers?", a: "Yes, 100%. We have a legal and contractual obligation to represent only buyers. We do not list properties, we do not accept commissions from sellers, and we are not affiliated with any selling agency. When you hire BidShield, we are working exclusively for your outcome." },
  { q: "How long does the search typically take?", a: "Most clients secure a property within 30–60 days of engagement. We typically present 2–4 shortlisted properties per week. If your brief is very specific or your budget is tight for the target suburb, searches can take longer — we will be honest about realistic timelines from the start." },
  { q: "Can you access off-market properties?", a: "Yes. 38% of properties we secure for clients are never publicly listed. Over 14 years, we have built relationships with hundreds of Melbourne agents who contact us before properties hit the market. This gives our clients a genuine advantage — less competition, better terms, and often a better price." },
  { q: "Do you help with auction bidding only?", a: "No — we offer full-service advocacy from search through to settlement, as well as a standalone auction bidding service. If you have already found a property and just need someone to bid or negotiate for you, we offer that as a separate engagement." },
  { q: "What suburbs do you cover?", a: "We specialise in Melbourne's inner ring — inner north (Carlton, Fitzroy, Northcote, Brunswick), inner east (Hawthorn, Kew, Camberwell), inner west (Footscray, Yarraville), and inner south (South Yarra, Prahran, Windsor, St Kilda). We also assist with investment property searches in growth corridors across greater Melbourne." },
  { q: "Can you help SMSF buyers?", a: "Yes. We are experienced in SMSF property acquisition and understand the specific compliance requirements — sole purpose test, arm's-length transactions, related-party restrictions. We work alongside your SMSF accountant and auditor to ensure the purchase is structured correctly." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">FAQs</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900" style={{ fontFamily: "var(--font-display)" }}>Frequently Asked</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4, ease: "easeOut" as const }}
              className={`bg-white border rounded-2xl overflow-hidden transition-all duration-200 ${open === i ? "border-emerald-200 shadow-md shadow-emerald-100/50" : "border-slate-200"}`}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors">
                <span className="text-slate-900 font-bold text-sm sm:text-base leading-snug" style={{ fontFamily: "var(--font-display)" }}>{faq.q}</span>
                <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${open === i ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                  {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" as const }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-slate-100 pt-4">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
