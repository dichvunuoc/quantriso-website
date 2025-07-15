
const ProcessDiagram = () => {
  const processes = [
    { step: "1", title: "Phân tích", description: "Đánh giá hiện trạng", color: "bg-red-500" },
    { step: "2", title: "Thiết kế", description: "Xây dựng giải pháp", color: "bg-green-500" },
    { step: "3", title: "Triển khai", description: "Thực hiện dự án", color: "bg-blue-500" },
    { step: "4", title: "Đào tạo", description: "Chuyển giao kỹ năng", color: "bg-orange-500" },
    { step: "5", title: "Hỗ trợ", description: "Theo dõi & cải tiến", color: "bg-purple-500" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Quy trình tư vấn
          </h2>
          <p className="text-lg text-gray-600">
            Phương pháp tiếp cận có hệ thống với sự kết hợp giữa chuẩn quốc tế và thực tiễn Việt Nam
          </p>
        </div>

        <div className="relative">
          {/* Circular diagram */}
          <div className="w-80 h-80 mx-auto relative">
            {processes.map((process, index) => {
              const angle = (index * 72) - 90; // 72 degrees apart, starting from top
              const radian = (angle * Math.PI) / 180;
              const radius = 120;
              const x = Math.cos(radian) * radius;
              const y = Math.sin(radian) * radius;
              
              return (
                <div
                  key={index}
                  className={`absolute w-20 h-20 ${process.color} rounded-full flex items-center justify-center text-white font-bold transform -translate-x-1/2 -translate-y-1/2`}
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`
                  }}
                >
                  <div className="text-center">
                    <div className="text-sm">{process.step}</div>
                    <div className="text-xs">{process.title}</div>
                  </div>
                </div>
              );
            })}
            
            {/* Center circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-xs">
              QTS
            </div>
          </div>

          {/* Process descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-12">
            {processes.map((process, index) => (
              <div key={index} className="text-center">
                <div className={`w-12 h-12 ${process.color} rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold`}>
                  {process.step}
                </div>
                <h4 className="font-semibold text-gray-900">{process.title}</h4>
                <p className="text-sm text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessDiagram;
