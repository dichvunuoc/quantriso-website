"use client";
import { Button } from "@/components/ui/button";
import { MiniApp } from "@/data/appsData";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppHeroProps {
  appData: MiniApp;
}

const themeColorMap: Record<string, {
  iconBg: string;
  iconBorder: string;
  iconText: string;
  glowOrb: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  textGradient: string;
}> = {
  'bg-blue-500': {
    iconBg: 'bg-blue-500/10 dark:bg-blue-500/20',
    iconBorder: 'border-blue-200 dark:border-blue-500/30',
    iconText: 'text-blue-600 dark:text-blue-400',
    glowOrb: 'from-blue-500/15 to-indigo-500/0',
    badgeBg: 'bg-blue-50 dark:bg-blue-500/10',
    badgeText: 'text-blue-600 dark:text-blue-400',
    badgeBorder: 'border-blue-200 dark:border-blue-500/20',
    textGradient: 'from-slate-900 to-blue-900 dark:from-white dark:to-blue-400'
  },
  'bg-green-500': {
    iconBg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    iconBorder: 'border-emerald-200 dark:border-emerald-500/30',
    iconText: 'text-emerald-600 dark:text-emerald-400',
    glowOrb: 'from-emerald-500/15 to-teal-500/0',
    badgeBg: 'bg-emerald-50 dark:bg-emerald-500/10',
    badgeText: 'text-emerald-600 dark:text-emerald-400',
    badgeBorder: 'border-emerald-200 dark:border-emerald-500/20',
    textGradient: 'from-slate-900 to-emerald-900 dark:from-white dark:to-emerald-400'
  },
  'bg-purple-500': {
    iconBg: 'bg-purple-500/10 dark:bg-purple-500/20',
    iconBorder: 'border-purple-200 dark:border-purple-500/30',
    iconText: 'text-purple-600 dark:text-purple-400',
    glowOrb: 'from-purple-500/15 to-fuchsia-500/0',
    badgeBg: 'bg-purple-50 dark:bg-purple-500/10',
    badgeText: 'text-purple-600 dark:text-purple-400',
    badgeBorder: 'border-purple-200 dark:border-purple-500/20',
    textGradient: 'from-slate-900 to-purple-900 dark:from-white dark:to-purple-400'
  },
  'bg-red-500': {
    iconBg: 'bg-rose-500/10 dark:bg-rose-500/20',
    iconBorder: 'border-rose-200 dark:border-rose-500/30',
    iconText: 'text-rose-600 dark:text-rose-400',
    glowOrb: 'from-rose-500/15 to-red-500/0',
    badgeBg: 'bg-rose-50 dark:bg-rose-500/10',
    badgeText: 'text-rose-600 dark:text-rose-400',
    badgeBorder: 'border-rose-200 dark:border-rose-500/20',
    textGradient: 'from-slate-900 to-rose-900 dark:from-white dark:to-rose-400'
  },
  'bg-yellow-500': {
    iconBg: 'bg-amber-500/10 dark:bg-amber-500/20',
    iconBorder: 'border-amber-200 dark:border-amber-500/30',
    iconText: 'text-amber-600 dark:text-amber-400',
    glowOrb: 'from-amber-500/15 to-yellow-500/0',
    badgeBg: 'bg-amber-50 dark:bg-amber-500/10',
    badgeText: 'text-amber-600 dark:text-amber-400',
    badgeBorder: 'border-amber-200 dark:border-amber-500/20',
    textGradient: 'from-slate-900 to-amber-900 dark:from-white dark:to-amber-400'
  },
  'bg-amber-500': {
    iconBg: 'bg-amber-500/10 dark:bg-amber-500/20',
    iconBorder: 'border-amber-200 dark:border-amber-500/30',
    iconText: 'text-amber-600 dark:text-amber-400',
    glowOrb: 'from-amber-500/15 to-orange-500/0',
    badgeBg: 'bg-amber-50 dark:bg-amber-500/10',
    badgeText: 'text-amber-600 dark:text-amber-400',
    badgeBorder: 'border-amber-200 dark:border-amber-500/20',
    textGradient: 'from-slate-900 to-amber-900 dark:from-white dark:to-amber-400'
  },
  'bg-indigo-500': {
    iconBg: 'bg-indigo-500/10 dark:bg-indigo-500/20',
    iconBorder: 'border-indigo-200 dark:border-indigo-500/30',
    iconText: 'text-indigo-600 dark:text-indigo-400',
    glowOrb: 'from-indigo-500/15 to-blue-500/0',
    badgeBg: 'bg-indigo-50 dark:bg-indigo-500/10',
    badgeText: 'text-indigo-600 dark:text-indigo-400',
    badgeBorder: 'border-indigo-200 dark:border-indigo-500/20',
    textGradient: 'from-slate-900 to-indigo-900 dark:from-white dark:to-indigo-400'
  },
  'bg-violet-500': {
    iconBg: 'bg-violet-500/10 dark:bg-violet-500/20',
    iconBorder: 'border-violet-200 dark:border-violet-500/30',
    iconText: 'text-violet-600 dark:text-violet-400',
    glowOrb: 'from-violet-500/15 to-purple-500/0',
    badgeBg: 'bg-violet-50 dark:bg-violet-500/10',
    badgeText: 'text-violet-600 dark:text-violet-400',
    badgeBorder: 'border-violet-200 dark:border-violet-500/20',
    textGradient: 'from-slate-900 to-violet-900 dark:from-white dark:to-violet-400'
  },
  'bg-teal-500': {
    iconBg: 'bg-teal-500/10 dark:bg-teal-500/20',
    iconBorder: 'border-teal-200 dark:border-teal-500/30',
    iconText: 'text-teal-600 dark:text-teal-400',
    glowOrb: 'from-teal-500/15 to-emerald-500/0',
    badgeBg: 'bg-teal-50 dark:bg-teal-500/10',
    badgeText: 'text-teal-600 dark:text-teal-400',
    badgeBorder: 'border-teal-200 dark:border-teal-500/20',
    textGradient: 'from-slate-900 to-teal-900 dark:from-white dark:to-teal-400'
  }
};

const AppHero = ({ appData }: AppHeroProps) => {
  const IconComponent = appData.icon;
  const themeStyles = themeColorMap[appData.color] || {
    iconBg: 'bg-blue-500/10 dark:bg-blue-500/20',
    iconBorder: 'border-blue-200 dark:border-blue-500/30',
    iconText: 'text-blue-600 dark:text-blue-400',
    glowOrb: 'from-blue-500/15 to-indigo-500/0',
    badgeBg: 'bg-blue-50 dark:bg-blue-500/10',
    badgeText: 'text-blue-600 dark:text-blue-400',
    badgeBorder: 'border-blue-200 dark:border-blue-500/20',
    textGradient: 'from-slate-900 to-blue-900 dark:from-white dark:to-blue-400'
  };

  return (
    <div className="bg-white dark:bg-slate-950/80 rounded-3xl border border-blue-150/60 dark:border-slate-800/80 shadow-[0_15px_40px_rgba(18,81,249,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] p-6 md:p-8 relative overflow-hidden mb-8 backdrop-blur-md animate-fade-in">
      {/* Background Grids and lights */}
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-[0.04] dark:opacity-[0.12] pointer-events-none" />
      <div className={cn("absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br rounded-full blur-3xl opacity-[0.25] dark:opacity-[0.35] pointer-events-none transition-all duration-500", themeStyles.glowOrb)} />
      <div className={cn("absolute -bottom-24 -left-24 w-80 h-80 bg-gradient-to-tr rounded-full blur-3xl opacity-[0.1] dark:opacity-[0.15] pointer-events-none transition-all duration-500", themeStyles.glowOrb)} />

      <div className="flex items-center gap-4 mb-6 md:mb-8 relative z-10">
        <Button
          variant="outline"
          size="sm"
          className="text-slate-700 dark:text-slate-350 border-slate-300 dark:border-slate-800 hover:border-blue-450 dark:hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 font-bold transition-all duration-300 rounded-xl cursor-pointer"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại Chợ ứng dụng
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 md:gap-8 px-0 md:px-2 relative z-10">
        <div className="flex flex-col md:flex-row items-start gap-6 flex-1 w-full">
          <div className={cn(
            "w-20 h-20 rounded-3xl flex items-center justify-center border shrink-0 shadow-lg transition-transform duration-500 hover:rotate-6",
            themeStyles.iconBg,
            themeStyles.iconBorder,
            themeStyles.iconText
          )}>
            <IconComponent className="w-10 h-10 animate-float" />
          </div>

          <div className="flex-1 space-y-3.5 w-full">
            <div className="flex flex-wrap items-center gap-3">
              <span className={cn(
                "text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full uppercase border backdrop-blur-sm",
                themeStyles.badgeBg,
                themeStyles.badgeText,
                themeStyles.badgeBorder
              )}>
                Enterprise App
              </span>
              <span className="text-[10px] font-extrabold tracking-widest text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-3 py-1 rounded-full uppercase backdrop-blur-sm">
                ✓ Được tin dùng
              </span>
            </div>
            <h1 className={cn("text-3xl md:text-4xl font-extrabold tracking-tight leading-tight bg-gradient-to-r bg-clip-text text-transparent", themeStyles.textGradient)}>
              {appData.name}
            </h1>
            <p className="text-sm md:text-base text-slate-700 dark:text-slate-400 leading-relaxed max-w-2xl font-medium">
              {appData.description}
            </p>
          </div>
        </div>

        {/* Call to Actions on Right */}
        <div className="flex flex-row lg:flex-col items-center gap-3 w-full lg:w-auto pt-5 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-900">
          <a href={appData.buyLink || "/contact"} className="flex-1 lg:flex-none w-full">
            <Button size="xl" className="w-full lg:w-[180px] rounded-xl font-extrabold bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg dark:shadow-[0_0_20px_rgba(59,130,246,0.25)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer">
              Mua ngay
            </Button>
          </a>
          <a href={appData.trialLink || "/contact"} className="flex-1 lg:flex-none w-full">
            <Button variant="outline" size="xl" className="w-full lg:w-[180px] rounded-xl font-extrabold border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-350 bg-white dark:bg-slate-900/60 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 hover:border-blue-300 dark:hover:border-blue-500/30 hover:text-blue-700 dark:hover:text-blue-400 shadow-sm hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer">
              Dùng thử
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default AppHero;

