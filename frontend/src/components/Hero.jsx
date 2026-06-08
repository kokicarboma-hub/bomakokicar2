import React from "react";
import { Button } from "./ui/button";
import { Clock, ArrowDown, Leaf, Star } from "lucide-react";
import { HARVEST_TIME, HERO_IMAGE, HERO_IMAGE_RIGHT } from "../mock";

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-stone-50 via-orange-50/40 to-stone-50">
      {/* Soft background image with heavy fade */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur border border-stone-200 shadow-sm mb-8">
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

        {/* Right: Image with decorative cards */}
        <div className="relative hidden lg:block">
          <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
            <img
              src={HERO_IMAGE_RIGHT}
              alt="Sveže povrće"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 via-transparent to-transparent" />
          </div>

          {/* Floating "Bio" card top-left */}
          <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-stone-100 animate-[float_4s_ease-in-out_infinite]">
            <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-green-700" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-xs text-stone-500">100%</p>
              <p className="font-extrabold text-stone-900 text-sm">Prirodno</p>
            </div>
          </div>

          {/* Floating "Rating" card bottom-right */}
          <div className="absolute -bottom-5 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-stone-100">
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
              ))}
            </div>
            <p className="text-xs text-stone-500">Preko 500+</p>
            <p className="font-extrabold text-stone-900 text-sm">Zadovoljnih kupaca</p>
          </div>

          {/* Decorative orange circle */}
          <div className="absolute -z-10 -top-8 -right-8 w-32 h-32 rounded-full bg-orange-200/40 blur-3xl" />
          <div className="absolute -z-10 -bottom-8 -left-8 w-40 h-40 rounded-full bg-green-200/40 blur-3xl" />
        </div>

        <button
          onClick={() => scrollTo("benefits")}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center hover:scale-110 transition-transform animate-bounce"
        >
          <ArrowDown className="w-4 h-4 text-stone-600" />
        </button>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
