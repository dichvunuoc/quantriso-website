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
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="sm" className="text-gray-600 cursor-pointer" onClick={() => window.history.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Button>
      </div>
      <div className="flex flex-row justify-between items-center px-4">
        <div className="flex items-start gap-6">
          <div className={`${appData.color} p-4 rounded-2xl`}>
            <IconComponent className="w-12 h-12 text-white" />
          </div>
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {appData.name}
            </h1>
            <p className="text-gray-600 mb-4">
              {appData.description}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 ">
          <Link href={appData.buyLink || "/contact"}>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white w-[150px]">
              Mua ngay
            </Button>
          </Link>
          <Link href={appData.trialLink || "/contact"}>
            <Button variant="outline" className="border-gray-300 w-[150px]">
              Dùng thử
            </Button>
          </Link>
        </div>
      </div>
      
    </div>
  );
};

export default AppHero;
