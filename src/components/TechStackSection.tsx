"use client";
import { motion } from "motion/react";
import { Shield, Lock, Globe, Layers, Cpu, Zap } from "lucide-react";

const techStack = [
  { name: "Next.js 15", category: "Framework" },
  { name: "React 19", category: "UI Layer" },
  { name: "Kubernetes", category: "Orchestration" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Redis", category: "Cache" },
  { name: "OpenAI API", category: "AI Core" },
  { name: "WebSocket", category: "Real-time" },
  { name: "Docker", category: "Container" },
  { name: "Nginx", category: "Gateway" },
  { name: "AWS VN", category: "Cloud" },
];

const certifications = [
  { icon: Shield, label: "ISO 27001", sub: "Bảo mật thông tin" },
  { icon: Lock, label: "Nghị định 53/2022", sub: "An ninh mạng VN" },
  { icon: Globe, label: "VAS Compliant", sub: "Kế toán doanh nghiệp" },
  { icon: Layers, label: "Thông tư 200", sub: "Chế độ kế toán" },
  { icon: Cpu, label: "Tier 3 Datacenter", sub: "Uptime 99.99%" },
  { icon: Zap, label: "SOC 2 Ready", sub: "Kiểm soát dữ liệu" },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.07, duration: 0.5 },
  }),
};

const TechStackSection = () => {
  return (
    <section className="py-24 bg-slate-50/40 dark:bg-slate-900/20 border-y border-slate-100 dark:border-slate-800/60 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] glow-orb rounded-full pointer-events-none opacity-25" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label mx-auto w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Hạ tầng công nghệ
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Xây dựng trên nền công nghệ hàng đầu thế giới
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base font-medium">
            Kiến trúc microservices hiệu suất cao, bảo mật đa lớp và tuân thủ toàn bộ quy định pháp lý Việt Nam.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="tech-badge group">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:bg-cyan-400 transition-colors" />
                <span className="group-hover:text-blue-600 dark:group-hover:text-slate-100">{tech.name}</span>
                <span className="text-[10px] text-slate-400 border-l border-slate-200 dark:border-slate-700 pl-2">{tech.category}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          <span className="text-[11px] font-bold tracking-widest uppercase text-slate-400">Tiêu chuẩn & Chứng nhận</span>
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {certifications.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="enterprise-card p-4 text-center flex flex-col items-center gap-2.5 cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center border border-blue-100/50 dark:border-blue-900/40">
                  <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-slate-900 dark:text-slate-100 font-bold text-xs leading-tight">{cert.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{cert.sub}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
