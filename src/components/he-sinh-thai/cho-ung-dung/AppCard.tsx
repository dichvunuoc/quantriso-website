"use client";

import Link from "next/link";
import { AppCategory, isAppComingSoon, MiniApp } from "@/data/appsData";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface AppCardProps {
  app: MiniApp;
  category: AppCategory;
  index?: number;
  className?: string;
}

const ACCENT_FROM_COLOR: Record<string, string> = {
  "bg-blue-500": "blue",
  "bg-green-500": "emerald",
  "bg-purple-500": "purple",
  "bg-red-500": "rose",
  "bg-yellow-500": "amber",
  "bg-indigo-500": "indigo",
  "bg-violet-500": "violet",
  "bg-teal-500": "teal",
};

const iconStyles: Record<string, { wrap: string; icon: string }> = {
  blue: {
    wrap: "bg-blue-500/10 border-blue-400/25 text-blue-500 dark:bg-blue-500/15 dark:border-blue-400/30 dark:text-blue-400",
    icon: "group-hover:bg-blue-500 group-hover:border-blue-400 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(59,130,246,0.45)]",
  },
  emerald: {
    wrap: "bg-emerald-500/10 border-emerald-400/25 text-emerald-600 dark:bg-emerald-500/15 dark:border-emerald-400/30 dark:text-emerald-400",
    icon: "group-hover:bg-emerald-500 group-hover:border-emerald-400 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(16,185,129,0.45)]",
  },
  purple: {
    wrap: "bg-purple-500/10 border-purple-400/25 text-purple-600 dark:bg-purple-500/15 dark:border-purple-400/30 dark:text-purple-400",
    icon: "group-hover:bg-purple-500 group-hover:border-purple-400 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(168,85,247,0.45)]",
  },
  rose: {
    wrap: "bg-rose-500/10 border-rose-400/25 text-rose-600 dark:bg-rose-500/15 dark:border-rose-400/30 dark:text-rose-400",
    icon: "group-hover:bg-rose-500 group-hover:border-rose-400 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(244,63,94,0.45)]",
  },
  amber: {
    wrap: "bg-amber-500/10 border-amber-400/25 text-amber-600 dark:bg-amber-500/15 dark:border-amber-400/30 dark:text-amber-400",
    icon: "group-hover:bg-amber-500 group-hover:border-amber-400 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(245,158,11,0.45)]",
  },
  indigo: {
    wrap: "bg-indigo-500/10 border-indigo-400/25 text-indigo-600 dark:bg-indigo-500/15 dark:border-indigo-400/30 dark:text-indigo-400",
    icon: "group-hover:bg-indigo-500 group-hover:border-indigo-400 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(99,102,241,0.45)]",
  },
  violet: {
    wrap: "bg-violet-500/10 border-violet-400/25 text-violet-600 dark:bg-violet-500/15 dark:border-violet-400/30 dark:text-violet-400",
    icon: "group-hover:bg-violet-500 group-hover:border-violet-400 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(139,92,246,0.45)]",
  },
  teal: {
    wrap: "bg-teal-500/10 border-teal-400/25 text-teal-600 dark:bg-teal-500/15 dark:border-teal-400/30 dark:text-teal-400",
    icon: "group-hover:bg-teal-500 group-hover:border-teal-400 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(20,184,166,0.45)]",
  },
};

export function AppCard({ app, category, index = 0, className }: AppCardProps) {
  const { toast } = useToast();
  const comingSoon = isAppComingSoon(category, app);
  const LucideIcon = app.icon;
  const accent = ACCENT_FROM_COLOR[app.color] ?? "blue";
  const iconStyle = iconStyles[accent] ?? iconStyles.blue;

  const card = (
    <div
      className={cn(
        "group app-menu-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300",
        comingSoon
          ? "app-menu-card--soon cursor-default"
          : cn("app-menu-card--live", `app-menu-card--${accent}`, "hover:-translate-y-1"),
        className
      )}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Tech surface layers */}
      <div className="app-menu-card__grid pointer-events-none" aria-hidden />
      <div className="app-menu-card__glow pointer-events-none" aria-hidden />

      <div className="relative z-10 space-y-5">
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-sm transition-all duration-300",
              comingSoon
                ? "border-slate-300/50 bg-slate-100/80 text-slate-500 dark:border-slate-600/40 dark:bg-slate-800/50 dark:text-slate-400"
                : cn(iconStyle.wrap, "group-hover:scale-105", iconStyle.icon)
            )}
          >
            <LucideIcon size={22} />
          </div>

          {comingSoon ? (
            <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest text-amber-700 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-300">
              Sắp ra mắt
            </span>
          ) : (
            <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest text-blue-700 transition-colors group-hover:border-blue-400 group-hover:bg-blue-500 group-hover:text-white dark:border-blue-400/35 dark:bg-blue-500/15 dark:text-blue-300">
              Ứng dụng
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3
            className={cn(
              "text-base font-extrabold leading-snug tracking-tight transition-colors",
              comingSoon
                ? "text-slate-600 dark:text-slate-300"
                : "text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-200"
            )}
          >
            {app.name}
          </h3>
          <p
            className={cn(
              "line-clamp-3 text-xs leading-relaxed",
              comingSoon
                ? "text-slate-500 dark:text-slate-400"
                : "text-slate-600 dark:text-slate-300/90"
            )}
          >
            {app.description}
          </p>
        </div>
      </div>

      {!comingSoon && (
        <div className="app-menu-card__footer relative z-10 mt-4 flex items-center justify-between pt-4 text-xs font-bold">
          <span className="text-blue-600 transition-colors group-hover:text-blue-500 dark:text-blue-400 dark:group-hover:text-blue-300">
            Khám phá tính năng
          </span>
          <span className="text-sm text-blue-500 transition-transform duration-200 group-hover:translate-x-1 dark:text-blue-400">
            →
          </span>
        </div>
      )}
    </div>
  );

  if (comingSoon) {
    return (
      <button
        type="button"
        className="block h-full w-full cursor-default text-left"
        onClick={() =>
          toast({
            title: "Sắp ra mắt",
            description: `${app.name} đang được phát triển. Vui lòng quay lại sau!`,
          })
        }
      >
        {card}
      </button>
    );
  }

  return (
    <Link href={`/he-sinh-thai/cho-ung-dung/${app.id}`} className="block h-full">
      {card}
    </Link>
  );
}
