
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Target, 
  Users, 
  Award, 
  Lightbulb,
  CheckCircle,
  ArrowRight,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import Image from "next/image";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Tầm nhìn",
      description: "Trở thành nền tảng quản trị số hàng đầu Việt Nam, đồng hành cùng doanh nghiệp trong hành trình chuyển đổi số."
    },
    {
      icon: Users,
      title: "Sứ mệnh",
      description: "Cung cấp giải pháp công nghệ tiên tiến, giúp doanh nghiệp tối ưu hóa quy trình và đạt được mục tiêu kinh doanh."
    },
    {
      icon: Award,
      title: "Giá trị cốt lõi",
      description: "Đổi mới - Chất lượng - Tin cậy - Khách hàng là trung tâm trong mọi hoạt động của chúng tôi."
    },
    {
      icon: Lightbulb,
      title: "Đổi mới",
      description: "Không ngừng nghiên cứu và phát triển những giải pháp công nghệ mới để đáp ứng nhu cầu thị trường."
    }
  ];

  const milestones = [
    { year: "2020", event: "Thành lập công ty với đội ngũ 10 người" },
    { year: "2021", event: "Ra mắt sản phẩm đầu tiên và có 50+ khách hàng" },
    { year: "2022", event: "Mở rộng thị trường và đạt 200+ doanh nghiệp tin tưởng" },
    { year: "2023", event: "Nhận giải thưởng 'Sản phẩm công nghệ xuất sắc'" },
    { year: "2024", event: "Phục vụ 500+ khách hàng trên toàn quốc" }
  ];

  const team = [
    {
      name: "Đặng Bình Tân",
      position: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      description: "15+ năm kinh nghiệm trong lĩnh vực công nghệ và quản lý"
    },
    {
      name: "Trần Thị Diễm Quỳnh",
      position: "CTO",
      image: "https://images.unsplash.com/photo-1736321846342-79d0b17d5d85?w=300&h=300&fit=crop&crop=face",
      description: "Chuyên gia về kiến trúc hệ thống và phát triển phần mềm"
    },
    {
      name: "Lê Trọng Hữu",
      position: "Head of Product",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "Dẫn dắt phát triển sản phẩm và trải nghiệm người dùng"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white pb-20 pt-[120px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Về chúng tôi
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Quản trị số - Đối tác tin cậy trong hành trình chuyển đổi số của doanh nghiệp Việt Nam
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Câu chuyện của chúng tôi
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Được thành lập vào năm 2020, Quản trị số ra đời từ mong muốn giúp các doanh nghiệp Việt Nam 
                tiếp cận và ứng dụng công nghệ một cách hiệu quả nhất.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Với đội ngũ chuyên gia giàu kinh nghiệm và niềm đam mê công nghệ, chúng tôi đã phát triển 
                những giải pháp quản lý số toàn diện, giúp hàng trăm doanh nghiệp tối ưu hóa quy trình 
                và tăng trưởng bền vững.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Tìm hiểu thêm
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                width={1200}
                height={800}
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
                alt="Team working"
                className="rounded-lg"
              />
              <Image
                width={1200}
                height={800}
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop"
                alt="Modern office"
                className="rounded-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Giá trị cốt lõi
            </h2>
            <p className="text-xl text-gray-600">
              Những giá trị định hướng mọi hoạt động của chúng tôi
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-0">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Hành trình phát triển
            </h2>
            <p className="text-xl text-gray-600">
              Những cột mốc quan trọng trong lịch sử phát triển
            </p>
          </div>
          
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-20 text-2xl font-bold text-blue-600">
                  {milestone.year}
                </div>
                <div className="flex-shrink-0">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
                <div className="flex-1">
                  <p className="text-lg text-gray-700">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Đội ngũ lãnh đạo
            </h2>
            <p className="text-xl text-gray-600">
              Những con người tạo nên thành công của Quản trị số
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-0">
                <CardContent className="p-6">
                  <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                    <Image
                      width={1200}
                      height={800}
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.position}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Sẵn sàng hợp tác cùng chúng tôi?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Liên hệ ngay để được tư vấn giải pháp phù hợp nhất cho doanh nghiệp của bạn
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-center justify-center space-x-3">
              <Mail className="h-6 w-6" />
              <span>info@quantriso.vn</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Phone className="h-6 w-6" />
              <span>+84 981 325 335</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <MapPin className="h-6 w-6" />
              <span>TP. Hà Nội</span>
            </div>
          </div>
          
          <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-50">
            Liên hệ ngay
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
