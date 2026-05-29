import Image from "next/image";

const Partners = () => {
  const partners = [
    { name: "FranklinCovey", logo: "https://via.placeholder.com/150x60/0066cc/ffffff?text=FranklinCovey" },
    { name: "Balanced Scorecard Vietnam", logo: "https://via.placeholder.com/150x60/2d5aa0/ffffff?text=BSV" },
    { name: "Hogan Assessments", logo: "https://via.placeholder.com/150x60/dc2626/ffffff?text=Hogan" },
    { name: "SHRM", logo: "https://via.placeholder.com/150x60/1a472a/ffffff?text=SHRM" },
    { name: "Quantriso", logo: "https://via.placeholder.com/150x60/7c3aed/ffffff?text=Quantriso" }
  ];

  return (
    <section className="py-16 bg-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Đối tác toàn cầu
          </h2>
          <p className="text-lg opacity-90">
            Hợp tác với các tổ chức hàng đầu thế giới để mang đến giải pháp tối ưu cho doanh nghiệp Việt Nam
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="bg-white dark:bg-slate-100 rounded-lg p-6 flex items-center justify-center hover:shadow-lg transition-shadow">
              <Image
                width={1200}
                height={800}
                src={partner.logo}
                alt={partner.name}
                className="max-h-12 object-contain"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white/10 rounded-lg p-6 max-w-4xl mx-auto">
            <p className="text-lg leading-relaxed">
              Những giải pháp tư vấn của QTS Consulting là sự kết tinh giữa tinh hoa quản trị thế giới 
              vốn đã được chuẩn hóa trên phạm vi toàn cầu với sự am tường về môi trường kinh doanh đặc thù ở Việt Nam
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
