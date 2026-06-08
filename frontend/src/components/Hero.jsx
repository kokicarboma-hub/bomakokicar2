import React from "react";
import { Button } from "./ui/button";
import { Clock, ArrowDown } from "lucide-react";
import { HARVEST_TIME, HERO_IMAGE } from "../mock";

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-stone-50 via-orange-50/30 to-stone-50">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-90"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/20" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-stone-200 shadow-sm mb-8">
            <span className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
            </span>
            <Clock className="w-3.5 h-3.5 text-stone-700" />
            <span className="text-xs font-mono tracking-wider text-stone-700">
              Ubrano danas u {HARVEST_TIME} — Sveže
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tighter mb-6">
            <span className="block text-stone-900">Domaće</span>
            <span className="block text-stone-900">povrće</span>
            <span className="block text-orange-600 italic">iz srca Srbije</span>
          </h1>

          <p className="text-lg md:text-xl text-stone-600 leading-relaxed mb-10 max-w-lg">
            Sveže ubrano povrće direktno sa našeg gazdinstva u Tamniću. Kvalitet,
            tradicija i prirodan uzgoj za zdraviju ishranu vaše porodice.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => scrollTo("order")}
              className="h-14 px-8 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-base shadow-lg shadow-orange-600/20 hover:shadow-orange-600/40 transition-all hover:scale-[1.02]"
            >
              Poruči odmah
            </Button>
            <Button
              onClick={() => scrollTo("about")}
              variant="outline"
              className="h-14 px-8 rounded-full border-2 border-stone-300 hover:border-stone-900 hover:bg-stone-900 hover:text-white font-bold text-base transition-all"
            >
              O nama
            </Button>
          </div>
        </div>

        <button
          onClick={() => scrollTo("benefits")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center hover:scale-110 transition-transform animate-bounce"
        >
          <ArrowDown className="w-4 h-4 text-stone-600" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
