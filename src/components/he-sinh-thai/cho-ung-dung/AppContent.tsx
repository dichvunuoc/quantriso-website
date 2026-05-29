"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MiniApp } from "@/data/appsData";
import {
  Zap,
  Search,
  Sparkles,
  Clock,
  Shield,
  Target,
  LineChart,
  Users,
  Lock,
  FileText,
  BookOpen,
  ArrowRight,
  MonitorPlay,
  CheckCircle2
} from "lucide-react";

// Mapped icons to display inside the core benefits cards dynamically
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  Search,
  Sparkles,
  Clock,
  Shield,
  Target,
  LineChart,
  Users,
  Lock,
  FileText,
  BookOpen
};

interface AppContentProps {
  appData: MiniApp;
}

const AppContent = ({ appData }: AppContentProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Tổng quan nghiệp vụ" },
    { id: "features", label: "Tính năng chi tiết" },
    { id: "images", label: "Hình ảnh sản phẩm" },
  ];

  const formatText = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.trim()) {
        return (
          <p key={index} className="mb-5 leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-base">
            {line}
          </p>
        );
      }
      return null;
    });
  };

  const formatFeatures = (text: string) => {
    const lines = text.split('\n');
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lines.map((line, index) => {
          const match = line.trim().match(/^(\d+)\.\s*(.*)$/);
          if (match) {
            const num = match[1];
            const content = match[2];
            return (
              <div 
                key={index} 
                className="flex items-start gap-4.5 p-5 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl hover:border-blue-400 dark:hover:border-blue-500/50 hover:bg-white dark:hover:bg-slate-900/60 hover:shadow-elegant transition-all duration-300 group"
              >
                <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                  {num}
                </span>
                <span className="text-slate-800 dark:text-slate-200 font-bold text-sm md:text-base leading-relaxed">
                  {content}
                </span>
              </div>
            );
          } else if (line.startsWith('-')) {
            return (
              <div key={index} className="flex items-start gap-3 ml-4 mb-3 text-slate-700 dark:text-slate-350 font-medium text-sm md:text-base leading-relaxed col-span-full">
                <span className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0 animate-pulse" />
                <span>{line.substring(1).trim()}</span>
              </div>
            );
          } else if (line.trim()) {
            return (
              <p key={index} className="mb-4 leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm md:text-base col-span-full">
                {line}
              </p>
            );
          }
          return null;
        })}
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-950/80 rounded-3xl border border-blue-150/60 dark:border-slate-800/80 shadow-[0_15px_40px_rgba(18,81,249,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] overflow-hidden backdrop-blur-md animate-fade-in [animation-delay:150ms]">
      {/* Premium Sliding Pill Tab Navigation */}
      <div className="border-b border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/40 p-2 flex flex-wrap gap-2.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-3 text-sm font-extrabold rounded-xl transition-all duration-300 relative cursor-pointer",
                isActive
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200/50 dark:border-slate-850"
                  : "text-slate-500 dark:text-slate-450 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/30"
              )}
            >
              {tab.label}
              {isActive && (
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-450" />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="p-6 md:p-8">
        {activeTab === "overview" && (
          <div>
            {appData.benefits && appData.useCases ? (
              // Enhanced 2-Column Corporate SaaS layout
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Interactive Workflow Timeline */}
                <div className="lg:col-span-7 space-y-6">
                  <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 dark:text-white mb-6 flex items-center gap-3">
                    <span className="w-1.5 h-6.5 rounded-full bg-blue-600 dark:bg-blue-500" />
                    Quy trình Vận hành Thực tế
                  </h2>
                  <div className="relative pl-6 md:pl-8 border-l border-slate-200 dark:border-slate-800 space-y-8 py-2">
                    {appData.useCases.map((useCase, index) => (
                      <div key={index} className="relative group">
                        {/* Timeline Bullet Indicator */}
                        <div className="absolute -left-[35px] md:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 flex items-center justify-center transition-all duration-300 group-hover:border-blue-500 dark:group-hover:border-blue-400 group-hover:scale-110 shadow-sm">
                          <div className="w-2.5 h-2.5 rounded-full bg-blue-650 dark:bg-blue-500 animate-pulse" />
                        </div>
                        {/* Use case contents */}
                        <div className="space-y-1.5">
                          {useCase.step && (
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-450">
                              {useCase.step}
                            </span>
                          )}
                          <h3 className="text-base md:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                            {useCase.title}
                          </h3>
                          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                            {useCase.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Key Core Benefits panel */}
                <div className="lg:col-span-5">
                  <div className="bg-slate-50/50 dark:bg-slate-900/30 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 space-y-6 shadow-elegant sticky top-6">
                    <h3 className="text-lg md:text-xl font-extrabold text-slate-950 dark:text-white flex items-center gap-2">
                      Lợi ích Cốt lõi & Giá trị
                    </h3>
                    <div className="space-y-5">
                      {appData.benefits.map((benefit, index) => {
                        const IconComponent = iconMap[benefit.iconName || "Zap"] || Zap;
                        return (
                          <div key={index} className="flex gap-4 items-start">
                            <div className="p-2.5 rounded-2xl bg-blue-550/10 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 border border-blue-500/10 shrink-0">
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <div className="space-y-1">
                              <h4 className="font-extrabold text-sm md:text-base text-slate-900 dark:text-slate-150">
                                {benefit.title}
                              </h4>
                              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                {benefit.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Fallback for non-enterprise apps to ensure backwards compatibility
              <div className="prose max-w-none">
                <div className="text-slate-700 dark:text-slate-350 text-base leading-relaxed">
                  <h2 className="text-xl font-extrabold text-slate-950 dark:text-white mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-5 rounded bg-blue-600 dark:bg-blue-500" />
                    Mô tả Kịch bản Ứng dụng Thực tế
                  </h2>
                  <div className="bg-slate-50/30 dark:bg-slate-900/20 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl">
                    {formatText(appData.content)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "features" && (
          <div className="prose max-w-none">
            <div className="text-slate-700 dark:text-slate-350 text-base leading-relaxed">
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 dark:text-white mb-6 flex items-center gap-3">
                <span className="w-1.5 h-6.5 rounded-full bg-blue-600 dark:bg-blue-500" />
                Danh mục Phân hệ Tính năng May đo
              </h2>
              <div className="mt-4">
                {formatFeatures(appData.features)}
              </div>
            </div>
          </div>
        )}

        {activeTab === "images" && (
          <div className="py-2 animate-fade-in">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 dark:text-white mb-6 flex items-center gap-3">
              <span className="w-1.5 h-6.5 rounded-full bg-blue-600 dark:bg-blue-500" />
              Thư viện Giao diện Vận hành
            </h2>
            {appData.images && appData.images.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {appData.images.map((img, index) => (
                  <div key={index} className="rounded-2xl overflow-hidden border border-blue-100 dark:border-slate-800 shadow-md hover:border-blue-450 dark:hover:border-blue-500/40 transition-all duration-300 bg-slate-50/20">
                    <img 
                      src={img} 
                      alt={`${appData.name} - hình ảnh ${index + 1}`} 
                      className="w-full h-auto object-contain transition-transform duration-500 hover:scale-[1.02]" 
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ) : (
              // Premium design mockup placeholder if no custom screenshots exist
              <div className="text-center py-10 px-6 bg-slate-50/50 dark:bg-slate-900/20 border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl relative overflow-hidden max-w-2xl mx-auto shadow-sm">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/5 dark:bg-blue-500/[0.02] rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative z-10 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 border border-blue-150/40 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto shadow-sm animate-float">
                    <MonitorPlay className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-slate-950 dark:text-white font-extrabold text-base md:text-lg">
                      Môi trường Trải nghiệm Tương tác Sandbox
                    </h4>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed font-medium">
                      Ứng dụng này đã được tích hợp môi trường chạy thử trực tuyến hoàn chỉnh. Bạn có thể nhấn trực tiếp vào nút <strong className="text-blue-600 dark:text-blue-450">"Dùng thử"</strong> ở khung giới thiệu bên trên để trực tiếp khám phá các chức năng vận hành trực quan.
                    </p>
                  </div>
                  
                  <div className="pt-2 flex flex-wrap gap-2.5 justify-center">
                    <span className="inline-flex items-center gap-1 text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-350 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-3 py-1.5 rounded-full shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      Thời gian thực (Real-time)
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-350 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-3 py-1.5 rounded-full shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      Không cần cấu hình phức tạp
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppContent;

