import React from "react";
import { Truck, MessageCircle, CreditCard, ArrowUpRight } from "lucide-react";
import { benefits } from "../mock";

const iconMap = { Truck, MessageCircle, CreditCard };

const Benefits = () => {
  return (
    <section id="benefits" className="bg-white border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-100">
        {benefits.map((b) => {
          const Icon = iconMap[b.icon];
          const content = (
            <div className="flex items-center gap-4 py-6 md:py-8 px-2 md:px-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-100 transition-colors">
                <Icon className="w-6 h-6 text-orange-600" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h3 className="font-extrabold text-stone-900 mb-0.5 flex items-center gap-1">
                  {b.title}
                  {b.link && (
                    <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  )}
                </h3>
                <p className="text-sm text-stone-500">{b.description}</p>
              </div>
            </div>
          );
          return b.link ? (
            <a key={b.title} href={b.link} target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          ) : (
            <div key={b.title}>{content}</div>
          );
        })}
      </div>
    </section>
  );
};

export default Benefits;
