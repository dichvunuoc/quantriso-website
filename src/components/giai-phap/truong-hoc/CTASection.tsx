import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section 
      className="relative py-20 overflow-hidden"
      style={{
        backgroundImage: `url(/images/truong-hoc/school-building.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#233a5ecc,#1ca7eccc)]" />
      
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          {/* Main CTA Content */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#fafafa] mb-6 leading-tight">
            Sẵn sàng chuyển đổi số cho{" "}
            <span className="text-[#ff9c3a]">trường học của bạn?</span>
          </h2>
          
          <p className="text-xl text-[#fafafa] mb-8 leading-relaxed">
            Hãy để chúng tôi đồng hành cùng bạn trong hành trình hiện đại hóa giáo dục. 
            Liên hệ ngay để được tư vấn miễn phí và trải nghiệm demo thực tế.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button size="lg" className="text-lg px-8 py-4 font-semibold bg-[#ff9c3a] text-[#fafafa] hover:bg-[#ffb15c]">
              Liên hệ tư vấn ngay
            </Button>
            <Button size="lg" className="text-lg px-8 py-4 font-semibold bg-[#ffffffcc] text-[#233a5e] border border-[#ff9c3a] hover:bg-[#ffb15c] hover:text-[#233a5e]">
              Đăng ký demo miễn phí
            </Button>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 p-6 bg-[#fafafa33] backdrop-blur-sm rounded-xl border border-[#fafafa33]">
              <div className="w-12 h-12 bg-[#ff9c3a] rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-[#fafafa]" />
              </div>
              <div className="text-left">
                <div className="text-sm text-[#fafafa] font-medium">Hotline</div>
                <div className="text-lg text-[#fafafa] font-bold">1900 6868</div>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-3 p-6 bg-[#fafafa33] backdrop-blur-sm rounded-xl border border-[#fafafa33]">
              <div className="w-12 h-12 bg-[#1ca7ec] rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-[#fafafa]" />
              </div>
              <div className="text-left">
                <div className="text-sm text-[#fafafa] font-medium">Email</div>
                <div className="text-lg text-[#fafafa] font-bold">info@edulive.vn</div>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-[#fafafa33]">
            <p className="text-[#fafafa] mb-6">Đã được tin tưởng bởi hơn 500+ trường học trên toàn quốc</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
              {/* Placeholder for partner logos */}
              <div className="w-24 h-12 bg-[#fafafa33] rounded-lg flex items-center justify-center">
                <span className="text-[#fafafa] text-xs font-bold">Partner 1</span>
              </div>
              <div className="w-24 h-12 bg-[#fafafa33] rounded-lg flex items-center justify-center">
                <span className="text-[#fafafa] text-xs font-bold">Partner 2</span>
              </div>
              <div className="w-24 h-12 bg-[#fafafa33] rounded-lg flex items-center justify-center">
                <span className="text-[#fafafa] text-xs font-bold">Partner 3</span>
              </div>
              <div className="w-24 h-12 bg-[#fafafa33] rounded-lg flex items-center justify-center">
                <span className="text-[#fafafa] text-xs font-bold">Partner 4</span>
              </div>
            </div>
          </div>
        </div>
      </div>

  {/* Floating elements */}
  <div className="absolute top-10 left-10 w-20 h-20 bg-[#ff9c3a33] rounded-full backdrop-blur-sm animate-float" />
  <div className="absolute bottom-10 right-10 w-16 h-16 bg-[#1ca7ec33] rounded-full backdrop-blur-sm animate-float" style={{ animationDelay: "3s" }} />
    </section>
  );
};

export default CTASection;