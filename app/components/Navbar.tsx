"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Phone, Menu, X, ChevronRight } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#071a10]/95 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-600/30">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>
            Bid<span className="text-emerald-400">Shield</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-slate-300 hover:text-emerald-400 text-sm font-medium transition-colors">{l.label}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:0391234567" className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 text-sm font-medium transition-colors">
            <Phone className="w-4 h-4" /> (03) 9123 4567
          </a>
          <a href="#contact" className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-emerald-600/30">
            Free Strategy Call <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#071a10]/98 backdrop-blur-md border-t border-white/10 overflow-hidden">
            <div className="px-5 py-4 space-y-3">
              {links.map((l) => <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block text-slate-300 hover:text-emerald-400 text-sm font-medium py-1.5 transition-colors">{l.label}</a>)}
              <a href="tel:0391234567" className="flex items-center gap-2 text-slate-300 text-sm font-medium py-1.5"><Phone className="w-4 h-4 text-emerald-400" />(03) 9123 4567</a>
              <a href="#contact" className="block bg-emerald-600 text-white text-center px-4 py-3 rounded-xl text-sm font-bold mt-2">Book Free Strategy Call</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
