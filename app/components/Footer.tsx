import { ShieldCheck, Phone, Mail, MapPin, Clock } from "lucide-react";

const services = ["Home Buyer Service", "Investment Property", "Auction Bidding", "Off-Market Access", "Due Diligence", "SMSF Property"];

export default function Footer() {
  return (
    <footer className="bg-[#030d06] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-white" /></div>
              <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>Bid<span className="text-emerald-400">Shield</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">Melbourne&apos;s most trusted buyers agency. Licensed buyers advocates representing purchasers exclusively across Melbourne&apos;s inner suburbs. Average client saving: $61,400.</p>
            <a href="tel:0391234567" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
              <Phone className="w-4 h-4" /> (03) 9123 4567
            </a>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Services</h4>
            <ul className="space-y-2.5">{services.map((s) => <li key={s}><a href="#services" className="text-slate-400 hover:text-emerald-400 text-sm transition-colors">{s}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Our Areas</h4>
            <ul className="space-y-2.5">{["Carlton & Fitzroy", "Hawthorn & Kew", "South Yarra & Prahran", "Northcote & Brunswick", "Yarraville & Footscray", "St Kilda & Windsor"].map((t) => <li key={t}><span className="text-slate-400 text-sm">{t}</span></li>)}</ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><Phone className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" /><a href="tel:0391234567" className="text-slate-400 hover:text-emerald-400 text-sm">(03) 9123 4567</a></li>
              <li className="flex items-start gap-3"><Mail className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" /><a href="mailto:hello@bidshield.com.au" className="text-slate-400 hover:text-emerald-400 text-sm">hello@bidshield.com.au</a></li>
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" /><span className="text-slate-400 text-sm">Suite 4, 200 Queen St<br />Melbourne CBD VIC 3000</span></li>
              <li className="flex items-start gap-3"><Clock className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" /><span className="text-slate-400 text-sm">Mon–Fri 8am–6pm<br />Saturday by appointment</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} BidShield Buyers Agency. All rights reserved. Melbourne, VIC. Licensed Real Estate Agent.</p>
          <div className="flex flex-wrap items-center gap-4 text-slate-600 text-xs">
            <span>✓ Licensed Agent VIC</span><span>✓ Buyers Only</span><span>✓ REBAA Member</span><span>✓ 280+ Reviews</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
