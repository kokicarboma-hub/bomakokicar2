import React from "react";
import { Link } from "react-router-dom";
import { Leaf, Phone, Mail, MapPin, FileText } from "lucide-react";
import { PHONE, EMAIL, LICENSE } from "../mock";

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-5">
            <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-extrabold">Boma Kokičar</span>
          </div>
          <p className="text-stone-400 leading-relaxed mb-5 max-w-md">
            Porodična tradicija u uzgajanju najkvalitetnijeg domaćeg povrća. Prirodni
            resursi i održiva poljoprivreda za zdravlje na vašoj trpezi.
          </p>
          <div className="inline-flex items-center gap-2 text-xs text-stone-500">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            RPG licenca: {LICENSE}
          </div>
        </div>

        <div className="md:text-right">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500 mb-5">Kontakt</h4>
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex md:justify-end items-center gap-2 text-stone-300 hover:text-orange-400 transition-colors mb-2">
            <Phone className="w-4 h-4" /> {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`} className="flex md:justify-end items-center gap-2 text-stone-300 hover:text-orange-400 transition-colors mb-2">
            <Mail className="w-4 h-4" /> {EMAIL}
          </a>
          <div className="flex md:justify-end items-center gap-2 text-stone-400 text-sm mb-6">
            <MapPin className="w-4 h-4" /> Tamnić, Srbija
          </div>

          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500 mb-3">Načini plaćanja</h4>
          <div className="flex md:justify-end gap-2 mb-6">
            {["Kartica", "Uplatnica", "Gotovina"].map((p) => (
              <span key={p} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold">
                {p}
              </span>
            ))}
          </div>

          <Link
            to="/pravila"
            className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-orange-400 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Pravila korišćenja
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-stone-500">
        © 2026 Poljoprivredno Gazdinstvo Boma. Sva prava zadržana.
      </div>
    </footer>
  );
};

export default Footer;
