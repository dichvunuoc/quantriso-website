
const Statistics = () => {
  const stats = [
    {
      number: "200+",
      label: "Dự án thành công",
      description: "Các dự án tư vấn được triển khai hiệu quả"
    },
    {
      number: "150+",
      label: "Khách hàng tin tưởng",
      description: "Doanh nghiệp đã hợp tác và tin tưởng"
    },
    {
      number: "15+",
      label: "Năm kinh nghiệm",
      description: "Hoạt động trong lĩnh vực tư vấn quản lý"
    },
    {
      number: "50+",
      label: "Chuyên gia",
      description: "Đội ngũ tư vấn viên chuyên nghiệp"
    },
    {
      number: "98%",
      label: "Hài lòng khách hàng",
      description: "Tỷ lệ khách hàng hài lòng với dịch vụ"
    },
    {
      number: "24/7",
      label: "Hỗ trợ khách hàng",
      description: "Cam kết hỗ trợ liên tục cho khách hàng"
    }
  ];

  return (
    <section className="py-16 bg-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Con số ấn tượng
          </h2>
          <p className="text-lg opacity-90">
            Những thành tựu đáng tự hào của QTS Consulting
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">
                {stat.number}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {stat.label}
              </h3>
              <p className="text-blue-200">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
