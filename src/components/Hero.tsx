"use client";
import { Zap, PlayCircle, Shield, Server, Code2 } from 'lucide-react';
import { easeInOut, motion } from "motion/react";
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const textVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeInOut } },
};
const imageVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease: easeInOut } },
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100vh] pt-[120px] pb-[80px] overflow-hidden flex items-center bg-[#0A0F1E] text-white">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-30"
        src="/images/globe.mp4"
        poster="/images/globe.webp"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Layered Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1E]/60 via-[#0A0F1E]/40 to-[#0A0F1E]/90 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-enterprise z-0 pointer-events-none" />
      <div className="noise-overlay" />

      {/* Ambient Glows */}
      <div className="absolute top-[-10%] left-[15%] w-[700px] h-[700px] glow-orb-sapphire rounded-full pointer-events-none" />
      <div className="absolute top-[30%] right-[-5%] w-[500px] h-[500px] glow-orb-cyan-v2 rounded-full pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">

          {/* Text Column */}
          <motion.div
            className="space-y-8"
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            {/* Label Badge */}
            <div className="inline-flex items-center gap-2 bg-[#0D1526]/90 border border-blue-500/25 px-4 py-2 rounded-full backdrop-blur-sm shadow-lg">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
              </span>
              <span className="text-[11px] font-bold text-blue-300 tracking-widest uppercase">Nền tảng SaaS thế hệ mới</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-[42px] lg:text-[64px] font-black text-white leading-[1.1] tracking-tight">
                Nền tảng Quản trị Số
              </h1>
              <h1 className="text-[42px] lg:text-[64px] font-black leading-[1.1] tracking-tight text-gradient-sapphire">
                Doanh nghiệp Việt
              </h1>
            </div>

            {/* Subtext */}
            <p className="text-base lg:text-lg text-[#8BA3C7] leading-relaxed max-w-lg font-medium">
              Tự động hóa 80% quy trình vận hành. Giải pháp quản trị được chuẩn hóa theo pháp lý Việt Nam — triển khai trong 48 giờ.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/he-sinh-thai/cho-ung-dung">
                <Button
                  size="xl"
                  className="w-full sm:w-auto btn-enterprise font-bold rounded-xl text-white border-0 cursor-pointer"
                >
                  <Zap className="w-5 h-5" />
                  Khám phá 30+ Ứng dụng
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="xl"
                  className="w-full sm:w-auto border border-[#1E2D4A] hover:border-blue-500/60 text-[#8BA3C7] hover:text-white bg-[#0D1526]/50 hover:bg-[#0D1526] transition-all duration-300 rounded-xl font-bold backdrop-blur-sm cursor-pointer"
                >
                  <PlayCircle className="w-5 h-5 text-blue-400" />
                  Yêu cầu demo
                </Button>
              </Link>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap items-center gap-5 pt-6 border-t border-[#1E2D4A]">
              {[
                { icon: Shield, text: 'Dữ liệu lưu trữ tại Việt Nam' },
                { icon: Server, text: 'Chuẩn VAS & Thông tư 200' },
                { icon: Code2, text: 'OpenAPI & SDK đầy đủ' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm font-semibold text-[#8BA3C7]">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center">
                    <Icon className="w-3 h-3 text-emerald-400" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Dashboard Mockup Column */}
          <motion.div
            className="relative hidden lg:block group/mockup"
            initial="hidden"
            animate="visible"
            variants={imageVariants}
          >
            {/* Glow Behind Mockup */}
            <div className="absolute -inset-8 bg-gradient-to-tr from-blue-600/15 via-indigo-500/8 to-cyan-400/20 rounded-[48px] blur-3xl opacity-80 group-hover/mockup:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />

            {/* Dashboard Card */}
            <div className="relative z-10 rounded-2xl border border-[#1E2D4A] bg-[#0D1526] p-6 shadow-[0_40px_80px_rgba(0,0,0,0.6)] transition-all duration-700 group-hover/mockup:shadow-[0_50px_100px_rgba(15,82,186,0.15)] group-hover/mockup:-translate-y-2">

              {/* Window Chrome */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#1E2D4A]">
                <div className="flex space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/70" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/70" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
                </div>
                <div className="text-[9px] text-[#4A6080] font-bold tracking-widest font-mono uppercase">QTS PLATFORM — WORKSPACE</div>
                <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                  <span className="text-[9px] text-emerald-400 font-bold">LIVE</span>
                </div>
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Hiệu suất', value: '+42%', delta: '↑ 12% vs trước', color: 'emerald', borderColor: 'border-t-emerald-500/50' },
                  { label: 'Tiết kiệm', value: '-3 ngày', delta: '✓ Tự động hóa', color: 'amber', borderColor: 'border-t-amber-500/50' },
                  { label: 'AI CSKH', value: '82.4%', delta: '24/7 Online', color: 'blue', borderColor: 'border-t-blue-500/50' },
                ].map((card) => (
                  <div
                    key={card.label}
                    className={`bg-[#0A0F1E] border-t-2 ${card.borderColor} border-x border-b border-[#1E2D4A] p-3.5 rounded-xl hover:border-[#2E4A7A] hover:-translate-y-0.5 transition-all duration-300`}
                  >
                    <div className="text-[9px] text-[#4A6080] font-bold uppercase tracking-wider mb-1">{card.label}</div>
                    <div className="text-lg font-black text-white">{card.value}</div>
                    <div className={`text-[9px] font-bold mt-1 text-${card.color}-400`}>{card.delta}</div>
                  </div>
                ))}
              </div>

              {/* Chart Area */}
              <div className="bg-[#0A0F1E] rounded-xl p-4 border border-[#1E2D4A] relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-enterprise opacity-40 pointer-events-none" />
                <div className="flex items-center justify-between text-xs mb-3 relative z-10">
                  <span className="font-bold text-[#F0F6FF]">Tăng trưởng vận hành</span>
                  <span className="flex items-center gap-1.5 bg-blue-950/80 border border-blue-500/30 px-2 py-0.5 rounded text-[9px] font-bold text-blue-400 tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    LIVE FEED
                  </span>
                </div>

                {/* Bar Chart */}
                <div className="flex items-end gap-2 h-[90px] relative z-10">
                  {[28, 42, 35, 58, 50, 72, 90].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        height: `${h}%`,
                        background: i === 6
                          ? 'linear-gradient(to top, #0F52BA, #3B82F6, #22D3EE)'
                          : `rgba(59, 130, 246, ${0.15 + i * 0.04})`,
                        boxShadow: i === 6 ? '0 0 20px rgba(34, 211, 238, 0.4)' : 'none',
                      }}
                    />
                  ))}
                </div>

                <div className="flex justify-between text-[9px] text-[#4A6080] border-t border-[#1E2D4A] pt-2 mt-1 font-bold font-mono relative z-10">
                  <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>2026</span>
                </div>
              </div>

              {/* Floating Badge — Top Right */}
              <div className="absolute -top-5 -right-5 z-20 btn-enterprise px-5 py-3 rounded-2xl border border-white/10 animate-float">
                <div className="text-xl font-black font-mono">1,000+</div>
                <div className="text-[9px] text-blue-100 uppercase tracking-widest font-bold">Doanh nghiệp</div>
              </div>

              {/* Floating Badge — Bottom Left */}
              <div className="absolute -bottom-4 -left-5 z-20 bg-[#0D1526] border border-emerald-500/30 px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg backdrop-blur-md animate-float" style={{ animationDelay: '2s' }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <div className="text-[9px] font-bold tracking-widest uppercase font-mono text-emerald-400">VAS Certified</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
