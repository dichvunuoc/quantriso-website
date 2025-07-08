const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Đối tác toàn cầu uy tín",
      description: "Hợp tác trực tiếp với FranklinCovey, Balanced Scorecard Vietnam, Hogan Assessments và SHRM - những tổ chức hàng đầu thế giới."
    },
    {
      title: "Giải pháp được chuẩn hóa toàn cầu",
      description: "Áp dụng những phương pháp và công cụ quản trị đã được kiểm chứng và sử dụng rộng rãi trên toàn thế giới."
    },
    {
      title: "Am hiểu thị trường Việt Nam",
      description: "Kết hợp kinh nghiệm quốc tế với sự hiểu biết sâu sắc về môi trường kinh doanh và văn hóa doanh nghiệp Việt Nam."
    },
    {
      title: "Đội ngũ chuyên gia giàu kinh nghiệm",
      description: "Đội ngũ tư vấn viên được đào tạo bài bản, có chứng chỉ quốc tế và nhiều năm kinh nghiệm thực tiễn."
    }
  ];

  return (
<section style={{backgroundColor: "rgb(0 48 87 / 0.3)"}}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold" style={{color: "rgb(0 48 87)" , marginBottom: "1rem"}}>
            TẠI SAO CHỌN QTS CONSULTING?
          </h2>
          <p style={{color: "rgb(0 48 87 / 0.7)", maxWidth: "48rem", margin: "0 auto"}}>
            Sự kết hợp hoàn hảo giữa chuẩn mực quốc tế và hiểu biết bản địa
          </p>
        </div>
 
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div key={index} className="flex items-start space-x-4 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl text-white" style={{backgroundColor: "rgb(0 71 133)", transition: "transform 0.3s"}}>
                {index + 1}
              </div>
              <div>
                <h3 className="font-bold text-xl" style={{marginBottom: "0.75rem", color: "rgb(255 255 255)"}}>
                  {reason.title}
                </h3>
                <p style={{color: "rgb(255 255 255 / 0.7)", lineHeight: "1.625"}}>
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;