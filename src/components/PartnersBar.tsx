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
    <section className="py-14 bg-[#0D1526] border-y border-[#1E2D4A] overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <motion.p
          className="text-center text-[11px] font-bold tracking-[0.18em] uppercase text-[#4A6080]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Được tin dùng bởi hơn 1.000 doanh nghiệp tại Việt Nam
        </motion.p>
      </div>

      {/* Marquee Track */}
      <div className="relative">
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0D1526] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0D1526] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee gap-0">
          {doubled.map((partner, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-8 flex items-center"
            >
              {/* Logo Placeholder — styled as company name chip */}
              <div className="group flex items-center gap-2.5 px-6 py-3 rounded-xl border border-[#1E2D4A] bg-[#0A0F1E] hover:border-[#2E4A7A] hover:bg-[#0D1526] transition-all duration-300 cursor-default whitespace-nowrap">
                <div className="w-2 h-2 rounded-full bg-[#2E4A7A] group-hover:bg-blue-500 transition-colors" />
                <span className="text-sm font-bold text-[#4A6080] group-hover:text-[#8BA3C7] transition-colors tracking-wide">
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
