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

export function AppCard({ app, category, index = 0, className }: AppCardProps) {
  const { toast } = useToast();
  const comingSoon = isAppComingSoon(category, app);
  const LucideIcon = app.icon;

  const card = (
    <div
      className={cn(
        "group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-all duration-300",
        comingSoon
          ? "cursor-pointer hover:shadow-md"
          : "hover:shadow-lg hover:border-blue-200 transform hover:-translate-y-1",
        className
      )}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className={cn("flex items-center justify-between gap-4", comingSoon && "blur-[3px] select-none")}>
        <div
          className={cn(
            "w-14 h-14 bg-gradient-to-br rounded-xl flex items-center justify-center text-white text-2xl shadow-lg shrink-0",
            app.color,
            !comingSoon && "group-hover:scale-110 transition-transform duration-200"
          )}
        >
          <LucideIcon size={32} />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className={cn(
              "text-lg font-semibold text-gray-900 truncate",
              !comingSoon && "group-hover:text-blue-600 transition-colors"
            )}
          >
            {app.name}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed truncate">{app.description}</p>
        </div>
      </div>

      {comingSoon && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/30">
          <span className="rounded-full bg-gray-900/85 px-4 py-1.5 text-sm font-medium text-white shadow-lg">
            Sắp ra mắt
          </span>
        </div>
      )}
    </div>
  );

  if (comingSoon) {
    return (
      <button
        type="button"
        className="w-full text-left"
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
    <Link href={`/he-sinh-thai/cho-ung-dung/${app.id}`} className="block">
      {card}
    </Link>
  );
}
