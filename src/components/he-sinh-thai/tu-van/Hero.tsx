const Hero = () => {
  return (
<section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=1200&q=80)` }}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center" style={{color: "rgb(255 255 255)"}}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          QTS Consulting là đơn vị tư vấn chuyên sâu về
        </h1>
        <div className="text-xl md:text-2xl lg:text-3xl space-y-2 max-w-5xl mx-auto leading-relaxed">
          <p>"Tái tạo doanh nghiệp toàn diện", "Kiến tạo văn hóa doanh nghiệp",</p>
          <p>"Đánh giá nhân sự", "Kế hoạch đào tạo", "Xây dựng tư duy năng lực",</p>
          <p>"Xây dựng hệ thống quản lý", "Xây dựng hệ thống vận hành tối ưu" và</p>
          <p>"Xây dựng hệ thống Quản trị sản xuất & Chuỗi cung ứng"</p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32" style={{background: "linear-gradient(to top, rgb(255 255 255), transparent)", opacity: 0.6}} />
    </section>
  );
};

export default Hero;