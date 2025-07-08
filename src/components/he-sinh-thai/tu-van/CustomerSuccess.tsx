import { Card } from "@/components/ui/card";

const CustomerSuccess = () => {
  const successStories = [
    {
      title: "Chuyển đổi số doanh nghiệp sản xuất",
      description: "Hỗ trợ tập đoàn sản xuất lớn triển khai hệ thống quản trị hiện đại, tăng 40% hiệu quả vận hành.",
      industry: "Sản xuất",
      results: "+40% hiệu quả"
    },
    {
      title: "Phát triển năng lực lãnh đạo",
      description: "Đào tạo và phát triển đội ngũ lãnh đạo cho tập đoàn tài chính hàng đầu với phương pháp FranklinCovey.",
      industry: "Tài chính",
      results: "200+ lãnh đạo"
    },
    {
      title: "Tái cấu trúc tổ chức",
      description: "Tư vấn tái cấu trúc toàn diện cho doanh nghiệp bán lẻ, cải thiện năng suất và sự hài lòng nhân viên.",
      industry: "Bán lẻ",
      results: "+60% năng suất"
    }
  ];

  return (
<section style={{paddingTop: "5rem", paddingBottom: "5rem", backgroundColor: "rgb(255 255 255)"}}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 style={{fontSize: "1.875rem", fontWeight: "700", color: "rgb(0 48 87)", marginBottom: "1rem"}}>
            CÂU CHUYỆN THÀNH CÔNG
          </h2>
          <p style={{fontSize: "1.25rem", color: "rgba(0, 48, 87, 0.7)", maxWidth: "48rem", margin: "0 auto"}}>
            Những kết quả thiết thực mà QTS Consulting đã mang lại cho khách hàng
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <Card key={index} className="p-6 hover:shadow-elegant transition-all duration-300 group">
              <div className="mb-4">
                <span style={{display: "inline-block", padding: "0.25rem 0.75rem", backgroundColor: "rgba(0, 48, 87, 0.1)", color: "rgb(0 48 87)", borderRadius: "9999px", fontSize: "0.875rem", fontWeight: "600"}}>
                  {story.industry}
                </span>
              </div>
              <h3 style={{fontWeight: "700", fontSize: "1.25rem", marginBottom: "0.75rem", color: "rgb(0 48 87)", transition: "color 0.3s"}}>
                {story.title}
              </h3>
              <p style={{color: "rgba(0, 48, 87, 0.7)", lineHeight: "1.625", marginBottom: "1rem"}}>
                {story.description}
              </p>
              <div className="mt-auto">
                <div style={{fontWeight: "700", fontSize: "1.5rem", color: "rgb(0 48 87)"}}>
                  {story.results}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerSuccess;