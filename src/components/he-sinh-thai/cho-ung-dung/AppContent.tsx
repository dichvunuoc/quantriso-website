
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MiniApp } from "@/data/appsData";

interface AppContentProps {
  appData: MiniApp;
}

const AppContent = ({ appData }: AppContentProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Tổng quan", active: true },
    { id: "features", label: "Tính năng", active: false },
    { id: "images", label: "Hình ảnh sản phẩm", active: false },
  ];

  const formatText = (text: string) => {
    return text.split('\n').map((line, index) => (
      <p key={index} className="mb-4 leading-relaxed">
        {line}
      </p>
    ));
  };

  const formatFeatures = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      if (line.match(/^\d+\./)) {
        return (
          <h3 key={index} className="text-lg font-semibold text-gray-800 mt-6 mb-3">
            {line}
          </h3>
        );
      } else if (line.startsWith('-')) {
        return (
          <li key={index} className="ml-4 mb-2 text-gray-700 leading-relaxed">
            {line.substring(1).trim()}
          </li>
        );
      } else if (line.trim()) {
        return (
          <p key={index} className="mb-4 leading-relaxed text-gray-700">
            {line}
          </p>
        );
      }
      return null;
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-4 text-sm font-medium border-b-2 transition-colors",
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === "overview" && (
          <div className="prose max-w-none">
            <div className="text-gray-700 text-base">
              {formatText(appData.content)}
            </div>
          </div>
        )}

        {activeTab === "features" && (
          <div className="prose max-w-none">
            <div className="text-gray-700 text-base">
              {formatFeatures(appData.features)}
            </div>
          </div>
        )}

        {activeTab === "images" && (
          <div className="py-6">
            {appData.images && appData.images.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {appData.images.map((img, index) => (
                  <div key={index} className="rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                    <img 
                      src={img} 
                      alt={`${appData.name} - hình ảnh ${index + 1}`} 
                      className="w-full h-auto object-contain" 
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-500">
                  Chưa có hình ảnh sản phẩm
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
