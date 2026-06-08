import React from "react";
import { Sprout, Heart, ShieldCheck } from "lucide-react";
import { aboutFeatures, ABOUT_IMAGE, LICENSE } from "../mock";

const iconMap = { Sprout, Heart, ShieldCheck };

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src={ABOUT_IMAGE}
              alt="Gazdinstvo Boma Kokičar"
              className="w-full h-[400px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          {/* Floating license card */}
          <div className="absolute -bottom-6 left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-stone-100">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-700" />
            </div>
            <div>
              <p className="text-xs text-stone-500">RPG licenca</p>
              <p className="font-bold text-stone-900">{LICENSE}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-4">
            O nama
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] mb-6 text-stone-900">
            Obezbeđujemo zdravu hranu za vašu porodicu
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed mb-8">
            Naše povrće uzgajamo sa posebnom pažnjom i posvećenošću, koristeći prirodne
            metode proizvodnje bez štetnih hemikalija. Verujemo da se kvalitet prepoznaje u
            svakom zalogaju.
          </p>

          <div className="space-y-3">
            {aboutFeatures.map((f) => {
              const Icon = iconMap[f.icon];
              return (
                <div key={f.title} className="flex items-start gap-4 p-4 rounded-2xl bg-white hover:shadow-md transition-shadow border border-stone-100">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">{f.title}</h4>
                    <p className="text-sm text-stone-500">{f.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
