import { Card } from "@/components/ui/card";

const Partners = () => {
  const partners = [
    {
      name: "FranklinCovey",
      description: "FranklinCovey là Tổ chức toàn cầu hàng đầu trong lĩnh vực đào tạo và phát triển lãnh đạo",
      color: "bg-blue-600"
    },
    {
      name: "Balanced Scorecard Vietnam",
      description: "Balanced Scorecard và KPI là công cụ quản lý chiến lược hàng đầu",
      color: "bg-teal-600"
    },
    {
      name: "SHRM",
      description: "SHRM nhận là tổ chức lớn nhất và uy tín nhất thế giới chuyên về nguồn nhân lực",
      color: "bg-indigo-600"
    },
    {
      name: "Hogan Assessments",
      description: "Hogan Assessments là tổ chức hàng đầu thế giới về Đánh giá tâm lý học",
      color: "bg-slate-700"
    }
  ];

  return (
<section style={{paddingTop: "5rem", paddingBottom: "5rem", backgroundColor: "hsl(0 0% 98%)"}}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 style={{fontSize: "1.875rem", fontWeight: "700", color: "hsl(222.2 47.4% 11.2%)", marginBottom: "1rem"}}>
            ĐỐI TÁC TOÀN CẦU VỀ CHUYÊN MÔN
          </h2>
          <p style={{fontSize: "1.25rem", fontWeight: "600", color: "hsl(222.2 47.4% 11.2%)"}}>
            ĐỒNG HÀNH CÙNG QTS CONSULTING
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-elegant transition-all duration-300 group">
              <div className={`w-20 h-20 ${partner.color} rounded-lg mx-auto mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                <div className="w-16 h-16 bg-white rounded flex items-center justify-center">
                  <span style={{fontSize: "0.75rem", fontWeight: "700", color: "hsl( slate-700)"}}>{partner.name.split(' ')[0]}</span>
                </div>
              </div>
              <h3 style={{fontWeight: "700", fontSize: "1.125rem", marginBottom: "0.75rem", color: "hsl(222.2 84% 4.9%)"}}>
                {partner.name}
              </h3>
              <p style={{fontSize: "0.875rem", color: "hsl(215.4 16.3% 46.9%)", lineHeight: "1.5"}}>
                {partner.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;