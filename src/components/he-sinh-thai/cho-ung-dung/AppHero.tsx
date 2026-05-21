"use client";
import { Button } from "@/components/ui/button";
import { MiniApp } from "@/data/appsData";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface AppHeroProps {
  appData: MiniApp;
}

const AppHero = ({ appData }: AppHeroProps) => {
  const IconComponent = appData.icon;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-600"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Button>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 px-0 md:px-4">
        <div className="flex items-start gap-6">
          <div className={`${appData.color} p-4 rounded-2xl shrink-0`}>
            <IconComponent className="w-12 h-12 text-white" />
          </div>

          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {appData.name}
            </h1>
            <p className="text-base text-gray-600 mb-4">{appData.description}</p>
          </div>
        </div>
        <div className="flex flex-row md:flex-col items-center gap-2 w-full md:w-auto">
          <Link href={appData.buyLink || "/contact"} className="flex-1 md:flex-none">
            <Button variant="brand" className="w-full md:w-[150px]">
              Mua ngay
            </Button>
          </Link>
          <Link href={appData.trialLink || "/contact"} className="flex-1 md:flex-none">
            <Button variant="outline" className="w-full md:w-[150px]">
              Dùng thử
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AppHero;
