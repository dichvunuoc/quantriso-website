
const Awards = () => {
  const awards = [
    {
      year: "2024",
      title: "Top Consulting Firm Vietnam",
      organization: "Vietnam Business Excellence Awards",
      description: "Công nhận về chất lượng dịch vụ tư vấn xuất sắc"
    },
    {
      year: "2023",
      title: "Best HR Consulting Partner",
      organization: "HR Excellence Awards",
      description: "Đối tác tư vấn nhân sự tốt nhất khu vực"
    },
    {
      year: "2023",
      title: "Innovation in Management Consulting",
      organization: "Asian Consulting Awards",
      description: "Đổi mới sáng tạo trong lĩnh vực tư vấn quản lý"
    },
    {
      year: "2022",
      title: "Trusted Business Partner",
      organization: "Vietnam Chamber of Commerce",
      description: "Đối tác kinh doanh đáng tin cậy được công nhận"
    }
  ];

  return (
    <section className="py-16 bg-blue-50 dark:bg-slate-900/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Giải thưởng & Công nhận
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-400">
            Những thành tựu và sự công nhận từ cộng đồng doanh nghiệp
          </p>
        </div>

        <div className="space-y-8">
          {awards.map((award, index) => (
            <div key={index} className="bg-white dark:bg-slate-900/60 dark:border dark:border-slate-800/60 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <span className="bg-blue-600 dark:bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {award.year}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100">
                      {award.title}
                    </h3>
                  </div>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                    {award.organization}
                  </p>
                  <p className="text-gray-600 dark:text-slate-400">
                    {award.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;
