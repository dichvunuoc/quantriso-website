"use client";
import { Rocket, PlayCircle } from 'lucide-react';
import { easeInOut, motion } from "motion/react";
import Image from "next/image";
import Link from 'next/link';

const textVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: easeInOut } },
};
const imageVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: easeInOut } },
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100vh] pt-[40px] overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/images/globe.mp4"
        poster="/images/globe.webp"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/10 z-0 pointer-events-none" />
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 min-h-[100vh] lg:min-h-[100vh] flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Text Column */}
          <motion.div
            className="space-y-8"
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            <div className="space-y-6">
              <h1 className="text-[40px] lg:text-6xl font-bold text-white leading-tight drop-shadow-[0_2px_24px_rgba(59,130,246,0.7)]">
                Nền tảng quản trị
                <span className="text-blue-600 lg:block drop-shadow-[0_2px_32px_rgba(59,130,246,0.8)]"> doanh nghiệp số</span>
              </h1>
              <p className="text-base lg:text-xl text-white leading-relaxed max-w-lg">
                Tối ưu hóa quy trình quản lý với hệ sinh thái ứng dụng tích hợp hoàn chỉnh. 
                Giải pháp SaaS hiện đại cho doanh nghiệp thông minh.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={"/he-sinh-thai/cho-ung-dung"}>
                <button className="bg-blue-600 text-white cursor-pointer px-8 py-4 rounded-lg text-sm lg:text-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  <Rocket className="w-5 h-5" />
                  Bắt đầu ngay
                </button>
              </Link>
              <Link href={"/contact"}>
                <button className="bg-transparent border-2 cursor-pointer border-white text-white px-8 py-4 rounded-lg text-sm lg:text-lg font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 flex items-center justify-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  Yêu cầu demo
                </button>
              </Link>
            </div>
            <div className="flex items-center space-x-6 text-sm text-white pt-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Bảo mật dữ liệu
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Tích hợp nhanh chóng
              </div>
            </div>
          </motion.div>
          {/* Image Column */}
          <motion.div
            className="relative hidden lg:block"
            initial="hidden"
            animate="visible"
            variants={imageVariants}
          >
            <div className="relative rounded-2xl shadow-2xl">
              <Image
                width={1200}
                height={800}
                src="/images/doanh-nghiep-hero.png"
                alt="Quản trị số Platform"
                className="rounded-xl w-full h-auto"
              />
              {/* Floating elements for modern look */}
              <div className="absolute -top-8 -right-8 bg-blue-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">1000+</div>
                <div className="text-sm">khách hàng</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
