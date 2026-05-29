"use client";
import { Rocket, PlayCircle } from 'lucide-react';
import { easeInOut, motion } from "motion/react";
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeInOut } },
};
const imageVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, delay: 0.15, ease: easeInOut } },
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100vh] pt-[120px] pb-[80px] overflow-hidden flex items-center bg-slate-950 text-white">
      {/* Holographic Globe Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-45 dark:opacity-35"
        src="/images/globe.mp4"
        poster="/images/globe.webp"
        autoPlay
        loop
        muted
        playsInline
      />
      
      {/* Visual Depth Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950/80 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.08] z-0 pointer-events-none" />

      {/* Premium Ambient Light Orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] glow-orb rounded-full -translate-y-1/2 -translate-x-1/2 opacity-[0.25] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] glow-orb-cyan rounded-full opacity-[0.20] pointer-events-none" />
      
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
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-slate-900/90 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 tracking-wider uppercase shadow-md shadow-blue-500/5 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                <span>🚀 Nền tảng SaaS thế hệ mới</span>
              </div>
              
              <h1 className="text-[40px] lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight drop-shadow-[0_2px_15px_rgba(0,0,0,0.8)]">
                Nền tảng Quản trị Số <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 drop-shadow-[0_2px_20px_rgba(59,130,246,0.3)]">
                  Doanh nghiệp Việt
                </span>
              </h1>
              
              <p className="text-base lg:text-lg text-slate-350 leading-relaxed max-w-xl font-medium drop-shadow-[0_1px_10px_rgba(0,0,0,0.6)]">
                Tự động hóa 80% quy trình vận hành và khai phá sức mạnh AI. Giải pháp quản lý thông minh được chuẩn hóa theo đúng pháp lý, chế độ kế toán và thói quen làm việc tại Việt Nam.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link href="/he-sinh-thai/cho-ung-dung">
                <Button size="xl" className="w-full sm:w-auto shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 font-bold rounded-xl bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                  <Rocket className="w-5 h-5" />
                  Khám phá 30+ Ứng dụng
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="xl"
                  className="w-full sm:w-auto border-2 border-white/80 text-white bg-white/5 hover:bg-blue-600/20 hover:border-blue-400 hover:text-white transition-all duration-300 rounded-xl font-bold shadow-md cursor-pointer backdrop-blur-sm"
                >
                  <PlayCircle className="w-5 h-5 text-blue-400" />
                  Yêu cầu demo
                </Button>
              </Link>
            </div>

            {/* Local Trust Signal List */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-350 pt-6 border-t border-white/10">
              <div className="flex items-center font-bold">
                <svg className="w-4.5 h-4.5 text-emerald-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Dữ liệu lưu trữ bảo mật tại Việt Nam
              </div>
              <div className="flex items-center font-bold">
                <svg className="w-4.5 h-4.5 text-emerald-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Chuẩn hóa VAS & Thông tư 200
              </div>
            </div>
          </motion.div>

          {/* Image/Mockup Column with 3D Parallax Perspective */}
          <motion.div
            className="relative hidden lg:block group/mockup perspective-[1200px] [transform-style:preserve-3d]"
            initial="hidden"
            animate="visible"
            variants={imageVariants}
          >
            {/* High-end Holographic Glowing Backdrop Mesh */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-blue-600/25 via-indigo-500/10 to-cyan-400/30 rounded-[40px] blur-3xl opacity-75 group-hover/mockup:opacity-100 group-hover/mockup:scale-105 transition-all duration-700 pointer-events-none z-0" />
            
            {/* Glowing Accent Orb behind the top-right widget */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl pointer-events-none z-0 animate-pulse" />

            {/* Holographic Glassmorphic Dashboard Box */}
            <div className="relative z-10 rounded-3xl border border-white/10 dark:border-white/5 bg-gradient-to-br from-slate-900/85 to-slate-950/95 p-7 shadow-[0_30px_70px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover/mockup:[transform:translateY(-8px)_rotateX(2deg)_rotateY(-4deg)] group-hover/mockup:shadow-[0_45px_100px_rgba(59,130,246,0.18)] border-t-white/10 border-l-white/10">
              
              {/* Top Bar of the Mock Dashboard */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/5">
                <div className="flex space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 shadow-[0_0_8px_rgba(239,68,68,0.5)] cursor-pointer hover:scale-110 transition-transform" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 shadow-[0_0_8px_rgba(245,158,11,0.5)] cursor-pointer hover:scale-110 transition-transform" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.5)] cursor-pointer hover:scale-110 transition-transform" />
                </div>
                <div className="text-[10px] text-slate-400 font-black tracking-widest font-mono">WORKSPACE // QTS PLATFORM</div>
                <div className="w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shadow-inner">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                </div>
              </div>

              {/* Grid content representing real QTS products - Premium Accents */}
              <div className="grid grid-cols-3 gap-4 mb-5">
                {/* Metric Card 1 */}
                <div className="bg-slate-950/50 border-t-2 border-t-emerald-500/40 border-x border-b border-slate-800/40 p-4 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:border-emerald-500/30 hover:bg-slate-950/80 hover:-translate-y-1 transition-all duration-300 group/card">
                  <div className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wider mb-1">Hiệu suất</div>
                  <div className="text-xl font-black text-white group-hover/card:text-emerald-400 transition-colors">+42%</div>
                  <div className="text-[9px] text-emerald-400 font-extrabold flex items-center mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" />
                    ↑ 12% vs trước
                  </div>
                </div>
                
                {/* Metric Card 2 */}
                <div className="bg-slate-950/50 border-t-2 border-t-amber-500/40 border-x border-b border-slate-800/40 p-4 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:border-amber-500/30 hover:bg-slate-950/80 hover:-translate-y-1 transition-all duration-300 group/card">
                  <div className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wider mb-1">Kế toán</div>
                  <div className="text-xl font-black text-white group-hover/card:text-amber-400 transition-colors">-3 ngày</div>
                  <div className="text-[9px] text-emerald-400 dark:text-emerald-450 font-extrabold flex items-center mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" />
                    ✓ Tự động hóa
                  </div>
                </div>
                
                {/* Metric Card 3 */}
                <div className="bg-slate-950/50 border-t-2 border-t-blue-500/40 border-x border-b border-slate-800/40 p-4 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:border-blue-500/30 hover:bg-slate-950/80 hover:-translate-y-1 transition-all duration-300 group/card">
                  <div className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wider mb-1">AI CSKH</div>
                  <div className="text-xl font-black text-white group-hover/card:text-blue-400 transition-colors">82.4%</div>
                  <div className="text-[9px] text-blue-400 font-extrabold flex items-center mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping mr-1.5" />
                    Tự động 24/7
                  </div>
                </div>
              </div>

              {/* Chart Mockup Area */}
              <div className="bg-slate-950/80 rounded-2xl p-5 text-white relative overflow-hidden h-[180px] flex flex-col justify-between border border-slate-800/60 shadow-inner">
                {/* Subtle cyber background grid inside chart */}
                <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.05] pointer-events-none" />
                
                <div className="flex items-center justify-between text-xs text-slate-400 relative z-10">
                  <span className="font-extrabold text-slate-200">Tăng trưởng vận hành</span>
                  <span className="flex items-center space-x-1.5 bg-blue-950/80 border border-blue-500/30 px-2.5 py-0.5 rounded-md text-[9px] font-extrabold text-blue-400 tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    <span>LIVE FEED</span>
                  </span>
                </div>
                
                {/* Visual Chart Wave with Premium Neon Gradients */}
                <div className="flex items-end space-x-2.5 h-[100px] pt-4 relative z-10">
                  <div className="flex-1 bg-gradient-to-t from-blue-600/10 to-blue-500/20 rounded-t h-[30%] hover:h-[35%] hover:from-blue-500/30 hover:to-cyan-400/40 transition-all duration-300 cursor-pointer" />
                  <div className="flex-1 bg-gradient-to-t from-blue-600/10 to-blue-500/25 rounded-t h-[45%] hover:h-[50%] hover:from-blue-500/35 hover:to-cyan-400/45 transition-all duration-300 cursor-pointer" />
                  <div className="flex-1 bg-gradient-to-t from-blue-600/15 to-blue-500/20 rounded-t h-[35%] hover:h-[40%] hover:from-blue-500/30 hover:to-cyan-400/40 transition-all duration-300 cursor-pointer" />
                  <div className="flex-1 bg-gradient-to-t from-indigo-600/20 to-indigo-500/35 rounded-t h-[60%] hover:h-[65%] hover:from-indigo-500/45 hover:to-purple-400/50 transition-all duration-300 cursor-pointer" />
                  <div className="flex-1 bg-gradient-to-t from-indigo-600/15 to-indigo-500/30 rounded-t h-[50%] hover:h-[55%] hover:from-indigo-500/40 hover:to-purple-400/45 transition-all duration-300 cursor-pointer" />
                  <div className="flex-1 bg-gradient-to-t from-cyan-600/25 to-cyan-500/55 rounded-t h-[75%] hover:h-[80%] hover:from-cyan-500/65 hover:to-blue-400/70 transition-all duration-300 cursor-pointer" />
                  <div className="flex-1 bg-gradient-to-t from-blue-600 via-cyan-400 to-emerald-400 rounded-t h-[92%] hover:h-[96%] shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all duration-500 cursor-pointer" />
                </div>
                
                <div className="flex justify-between text-[10px] text-slate-500 border-t border-slate-900/60 pt-2 font-bold font-mono relative z-10">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                  <span>2026 (PROJECTED)</span>
                </div>
              </div>

              {/* Floating Badge 1 - Poping Top Right (Completely Visible) */}
              <div className="absolute -top-6 -right-6 z-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white px-5 py-3.5 rounded-2xl shadow-[0_12px_30px_rgba(18,81,249,0.3)] border border-white/20 hover:scale-105 active:scale-95 transition-all duration-300 font-bold hover:shadow-[0_18px_35px_rgba(18,81,249,0.45)] group-hover/mockup:[transform:translateZ(45px)] animate-float">
                <div className="text-xl font-black font-mono">1000+</div>
                <div className="text-[9px] text-blue-100 uppercase tracking-widest font-black">doanh nghiệp</div>
              </div>

              {/* Floating Badge 2 - Poping Bottom Left (Completely Visible) */}
              <div className="absolute -bottom-5 -left-6 z-20 bg-slate-950/90 text-emerald-400 px-5 py-3 rounded-2xl shadow-[0_12px_30px_rgba(16,185,129,0.15)] flex items-center space-x-2 border border-emerald-500/35 backdrop-blur-md hover:border-emerald-400/50 transition-all duration-300 group-hover/mockup:[transform:translateZ(30px)] hover:scale-105" style={{ animationDelay: '2s' }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <div className="text-[9px] font-black tracking-widest uppercase font-mono">VAS Approved</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
