"use client";
import { motion } from "framer-motion";
import { Home, TrendingUp, Search, Gavel, FileSearch, Users } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Home Buyer Service",
    desc: "Full end-to-end representation for owner-occupiers. We identify suitable properties, conduct due diligence, attend inspections, and negotiate hard — so you can focus on the excitement, not the stress.",
    tags: ["Search", "Inspect", "Negotiate", "Settle"],
    color: "bg-emerald-100 text-emerald-700",
    hover: "group-hover:border-emerald-200",
  },
  {
    icon: TrendingUp,
    title: "Investment Property",
    desc: "Data-driven investment property acquisition across Melbourne. We model yield, vacancy rates, capital growth corridors, and depreciation to identify the right asset for your portfolio goals.",
    tags: ["Yield analysis", "Growth suburbs", "Cash flow"],
    color: "bg-blue-100 text-blue-700",
    hover: "group-hover:border-blue-200",
  },
  {
    icon: Gavel,
    title: "Auction Bidding",
    desc: "Nervous about bidding at auction? We attend and bid on your behalf. We know exactly when to bid, how to control the room, and how to avoid the emotional traps that cost buyers thousands.",
    tags: ["Strategy", "Bid management", "Post-auction"],
    color: "bg-violet-100 text-violet-700",
    hover: "group-hover:border-violet-200",
  },
  {
    icon: Search,
    title: "Off-Market Access",
    desc: "38% of the properties we secure never publicly list. Our relationships with hundreds of Melbourne agents give our clients exclusive access to properties before — and instead of — public campaigns.",
    tags: ["Agent network", "Pre-market", "Exclusive"],
    color: "bg-amber-100 text-amber-700",
    hover: "group-hover:border-amber-200",
  },
  {
    icon: FileSearch,
    title: "Due Diligence",
    desc: "Contract reviews, building and pest inspections, strata reports, flood/bushfire overlays, council zoning — we check everything before you commit a dollar, protecting you from expensive surprises.",
    tags: ["Contract review", "B&P inspection", "Zoning"],
    color: "bg-rose-100 text-rose-700",
    hover: "group-hover:border-rose-200",
  },
  {
    icon: Users,
    title: "SMSF Property",
    desc: "Specialist guidance for buying investment property through your Self-Managed Super Fund. We navigate the compliance requirements and identify SMSF-appropriate assets in growth locations.",
    tags: ["SMSF", "Compliance", "Strategy"],
    color: "bg-teal-100 text-teal-700",
    hover: "group-hover:border-teal-200",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Services</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>We Represent Buyers Only</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Unlike selling agents who represent both sides, we work exclusively for you — with your interests as the only priority at every step.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc, tags, color, hover }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className={`group bg-white border border-slate-200 ${hover} rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300`}>
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-slate-900 font-bold text-base mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((t) => <span key={t} className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
