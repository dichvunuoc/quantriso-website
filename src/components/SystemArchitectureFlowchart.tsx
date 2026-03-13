import React from "react";

const nodeStyle = "bg-blue-700 text-white rounded-lg p-4 shadow-lg max-w-xs";
const connectorStyle = "w-8 h-1 bg-blue-400";

export const SystemArchitectureFlowchart = () => {
  return (
    <section className="bg-gray-900 text-white py-16 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Kiến trúc hệ thống</h2>
        <div className="flex justify-center">
          <div className="relative flex flex-col items-center">
            {/* Center node */}
            <div className={`${nodeStyle} mb-12 text-center`}>
              <h3 className="font-semibold text-xl mb-2">iLotusLand Platform</h3>
            </div>

            {/* Connectors and branches */}
            <div className="absolute top-24 left-1/2 transform -translate-x-1/2 flex space-x-40">
              {/* Left branches */}
              <div className="flex flex-col items-center space-y-12">
                {/* Water & Environment */}
                <div className="flex flex-col items-center">
                  <div className={`${nodeStyle} mb-4`}>
                    <h4 className="font-semibold">Water & Environment</h4>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>Nước thải</li>
                      <li>Nước ngầm</li>
                      <li>Nước mặt</li>
                      <li>Nước biển</li>
                      <li>Không khí</li>
                      <li>Khí thải</li>
                      <li>Khí không quan trắc</li>
                    </ul>
                  </div>
                  <div className={connectorStyle}></div>
                </div>

                {/* Equipment */}
                <div className="flex flex-col items-center">
                  <div className={`${nodeStyle} mb-4`}>
                    <h4 className="font-semibold">Equipment</h4>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>CCTV Camera</li>
                      <li>Máy lọc nước</li>
                    </ul>
                  </div>
                  <div className={connectorStyle}></div>
                </div>

                {/* Other Observations */}
                <div className="flex flex-col items-center">
                  <div className={`${nodeStyle} mb-4`}>
                    <h4 className="font-semibold">Other Observations</h4>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>Social Info</li>
                      <li>API API</li>
                      <li>Dữ liệu định kỳ/ Nhập tay</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right branches */}
              <div className="flex flex-col items-center space-y-12">
                {/* Apps Platform */}
                <div className="flex flex-col items-center">
                  <div className={`${nodeStyle} mb-4`}>
                    <h4 className="font-semibold">Apps Platform</h4>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>Thu thập dữ liệu</li>
                      <li>Kiểm tra Camera</li>
                      <li>Điều khiển từ xa</li>
                      <li>Phân tích tương tác</li>
                      <li>Tính phí</li>
                    </ul>
                  </div>
                  <div className={connectorStyle}></div>
                </div>

                {/* Data Sharing */}
                <div className="flex flex-col items-center">
                  <div className={`${nodeStyle} mb-4`}>
                    <h4 className="font-semibold">Data Sharing</h4>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>News / Website</li>
                      <li>API API</li>
                      <li>LED / TV</li>
                      <li>ACWAV</li>
                      <li>Smart City Integration</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
