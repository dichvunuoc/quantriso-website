import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactForm = () => {
  return (
<section style={{paddingTop: "5rem", paddingBottom: "5rem", background: "linear-gradient(90deg, rgb(0 48 87) 0%, rgb(210 40% 96.1%) 100%)"}}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div style={{color: "rgb(255 255 255)"}}>
            <h2 style={{fontSize: "1.875rem", fontWeight: "700", marginBottom: "1.5rem"}}>
              BẮT ĐẦU HÀNH TRÌNH CHUYỂN ĐỔI CỦA BẠN
            </h2>
            <p style={{fontSize: "1.25rem", marginBottom: "2rem", color: "rgba(255, 255, 255, 0.9)"}}>
              Liên hệ với QTS Consulting ngay hôm nay để được tư vấn miễn phí 
              về giải pháp quản trị phù hợp cho doanh nghiệp của bạn.
            </p>
            <div style={{marginBottom: "1rem"}}>
              <div style={{display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem"}}>
                <div style={{width: "1.5rem", height: "1.5rem", backgroundColor: "rgba(255, 255, 255, 0.2)", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <span style={{color: "rgb(255 255 255)", fontSize: "0.875rem"}}>✓</span>
                </div>
                <span style={{color: "rgba(255, 255, 255, 0.9)"}}>Tư vấn miễn phí lần đầu</span>
              </div>
              <div style={{display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem"}}>
                <div style={{width: "1.5rem", height: "1.5rem", backgroundColor: "rgba(255, 255, 255, 0.2)", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <span style={{color: "rgb(255 255 255)", fontSize: "0.875rem"}}>✓</span>
                </div>
                <span style={{color: "rgba(255, 255, 255, 0.9)"}}>Đánh giá hiện trạng doanh nghiệp</span>
              </div>
              <div style={{display: "flex", alignItems: "center", gap: "0.75rem"}}>
                <div style={{width: "1.5rem", height: "1.5rem", backgroundColor: "rgba(255, 255, 255, 0.2)", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <span style={{color: "rgb(255 255 255)", fontSize: "0.875rem"}}>✓</span>
                </div>
                <span style={{color: "rgba(255, 255, 255, 0.9)"}}>Đề xuất giải pháp phù hợp</span>
              </div>
            </div>
          </div>

          <Card className="p-8">
            <h3 className="text-2xl font-bold mb-6 text-center" style={{color: "rgb(222 222 222)"}}>
              Gửi yêu cầu tư vấn
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Họ và tên *" required />
                <Input placeholder="Số điện thoại *" required />
              </div>
              <Input placeholder="Email *" type="email" required />
              <Input placeholder="Công ty / Tổ chức" />
              <Textarea 
                placeholder="Mô tả về nhu cầu tư vấn của bạn *" 
                rows={4}
                required 
              />
              <Button className="w-full" size="lg">
                Gửi yêu cầu tư vấn
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;