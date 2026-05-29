"use client";
import { motion } from "motion/react";

const partners = [
  "Minh Hoàng Group",
  "Tech Retail Group",
  "IPS Education System",
  "C+ Office Space",
  "Saigon Logistics",
  "Nam Phú Construction",
  "Bắc Việt Trading",
  "Đại Nam Pharma",
  "TechMart Vietnam",
  "Green Build Corp",
];

const PartnersBar = () => {
  const doubled = [...partners, ...partners];

  return (
    <section className="py-14 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-800/60 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <motion.p
          className="text-center text-[11px] font-bold tracking-[0.18em] uppercase text-slate-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Được tin dùng bởi hơn 1.000 doanh nghiệp tại Việt Nam
        </motion.p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee gap-0">
          {doubled.map((partner, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-8 flex items-center"
            >
              <div className="group flex items-center gap-2.5 px-6 py-3 rounded-xl border border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/40 hover:border-blue-200 dark:hover:border-blue-800/40 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition-all duration-300 cursor-default whitespace-nowrap">
                <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 group-hover:bg-blue-500 transition-colors" />
                <span className="text-sm font-bold text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors tracking-wide">
                  {partner}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersBar;
