
import { FileText, Download } from "lucide-react";

const Publications = () => {
  const publications = [
    {
      title: "Báo cáo Xu hướng Lãnh đạo 2024",
      description: "Phân tích các xu hướng lãnh đạo mới trong bối cảnh kinh tế số",
      date: "2024.01",
      type: "Báo cáo"
    },
    {
      title: "Hướng dẫn Triển khai Balanced Scorecard",
      description: "Phương pháp luận chi tiết để xây dựng hệ thống BSC hiệu quả",
      date: "2023.12",
      type: "Sách hướng dẫn"
    },
    {
      title: "Bài viết về Đánh giá Nhân tài",
      description: "Ứng dụng Hogan Assessments trong môi trường doanh nghiệp Việt Nam",
      date: "2023.11",
      type: "Bài viết chuyên môn"
    },
    {
      title: "Nghiên cứu HR Trends Vietnam",
      description: "Xu hướng quản trị nhân sự tại các doanh nghiệp Việt Nam",
      date: "2023.10",
      type: "Nghiên cứu"
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Ấn phẩm & Nghiên cứu
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-400">
            Chia sẻ kiến thức và kinh nghiệm thông qua các nghiên cứu chuyên sâu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {publications.map((pub, index) => (
            <div key={index} className="border border-gray-200 dark:border-slate-800/60 rounded-lg p-6 hover:shadow-lg transition-shadow dark:bg-slate-900/30">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 px-2 py-1 rounded">
                      {pub.type}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-slate-400">{pub.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-gray-600 dark:text-slate-400 mb-4">
                    {pub.description}
                  </p>
                  <button className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                    <Download className="w-4 h-4 mr-2" />
                    Tải xuống
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
