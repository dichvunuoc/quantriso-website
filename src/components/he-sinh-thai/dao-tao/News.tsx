import { Calendar, ArrowRight, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const News = () => {
  const news = [
    {
      title: "Quản trị số được công nhận đạt chuẩn kiểm định chất lượng quốc tế",
      excerpt: "Học viện chính thức nhận chứng nhận kiểm định chất lượng từ tổ chức ISO, khẳng định vị thế hàng đầu về đào tạo quản lý.",
      date: "15/12/2024",
      category: "Thành tích",
      image: "bg-gradient-to-br from-blue-400 to-blue-600"
    },
    {
      title: "Khai giảng khóa học Quản lý Doanh nghiệp số K20",
      excerpt: "Chào đón 150 học viên mới tham gia chương trình đào tạo quản lý doanh nghiệp và chuyển đổi số.",
      date: "10/12/2024",
      category: "Tuyển sinh",
      image: "bg-gradient-to-br from-green-400 to-green-600"
    },
    {
      title: "Hội thảo quốc tế về Quản trị số và AI 2024",
      excerpt: "Sự kiện quy tụ hơn 500 chuyên gia trong và ngoài nước thảo luận về xu hướng quản trị trong thời đại AI.",
      date: "05/12/2024",
      category: "Sự kiện",
      image: "bg-gradient-to-br from-purple-400 to-purple-600"
    },
    {
      title: "Học viên Quản trị số đạt giải Nhất cuộc thi Khởi nghiệp công nghệ",
      excerpt: "Dự án ứng dụng AI trong quản lý doanh nghiệp của học viên đã giành được giải thưởng cao nhất.",
      date: "28/11/2024",
      category: "Thành tích",
      image: "bg-gradient-to-br from-orange-400 to-orange-600"
    }
  ];

  return (
    <section id="news" className="py-24 bg-gray-50 dark:bg-slate-900/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Tin tức & Sự kiện
          </h2>
          <p className="text-xl text-gray-600 dark:text-slate-400 max-w-3xl mx-auto">
            Cập nhật những thông tin mới nhất về hoạt động của học viện, 
            thành tích của học viên và các sự kiện quan trọng trong lĩnh vực quản trị số.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Featured News */}
          <div className="lg:row-span-2">
            <div className="bg-white dark:bg-slate-900/40 dark:border dark:border-slate-800/60 rounded-2xl shadow-xl overflow-hidden h-full">
              <Image 
                width={1200}
                height={800}
                src="https://images.unsplash.com/photo-1594122230689-45899d9e6f69?auto=format&fit=crop&w=600&q=80" 
                alt="Technology and digital displays"
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
                    {news[0].category}
                  </span>
                  <div className="flex items-center ml-4 text-gray-500 dark:text-slate-400 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {news[0].date}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4 leading-tight">
                  {news[0].title}
                </h3>
                <p className="text-gray-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {news[0].excerpt}
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Đọc thêm
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Other News */}
          <div className="space-y-6">
            {news.slice(1).map((item, index) => (
              <div key={index} className="bg-white dark:bg-slate-900/40 dark:border dark:border-slate-800/60 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="flex">
                  <div className={`${item.image} w-24 h-24 flex items-center justify-center flex-shrink-0`}>
                    <Tag className="w-6 h-6 text-white" />
                  </div>
                  <div className="p-4 flex-1">
                    <div className="flex items-center mb-2">
                      <span className="px-2 py-1 bg-gray-100 dark:bg-slate-800/60 text-gray-700 dark:text-slate-300 rounded text-xs font-medium">
                        {item.category}
                      </span>
                      <div className="flex items-center ml-3 text-gray-500 dark:text-slate-400 text-xs">
                        <Calendar className="w-3 h-3 mr-1" />
                        {item.date}
                      </div>
                    </div>
                    <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2 line-clamp-2 text-sm">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 dark:text-slate-400 text-xs line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Đăng ký nhận tin tức</h3>
          <p className="mb-6 opacity-90">
            Nhận thông tin mới nhất về các chương trình, sự kiện và tin tức từ Quản trị số
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Nhập email của bạn"
              className="flex-1 px-4 py-[9px] rounded-lg text-gray-900 dark:text-slate-100 placeholder-gray-500 dark:placeholder-slate-400 bg-white dark:bg-slate-900/60 dark:border dark:border-slate-700"
            />
            <Button className="bg-white text-blue-600 hover:bg-blue-50 dark:bg-slate-100 dark:text-blue-800 dark:hover:bg-white px-6">
              Đăng ký
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
