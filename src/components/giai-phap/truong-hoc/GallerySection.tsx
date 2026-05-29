"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, X, ZoomIn } from "lucide-react";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  const galleryImages = [
    {
      src: "/images/truong-hoc/gallery1.png",
      title: "Lớp học tương tác",
      description: "Học sinh sử dụng tablet trong môi trường học tập hiện đại"
    },
    {
      src: "/images/truong-hoc/gallery2.png",
      title: "Bảng tương tác thông minh",
      description: "Giáo viên và học sinh tương tác trực tiếp với bảng thông minh"
    },
    {
      src: "/images/truong-hoc/gallery3.png",
      title: "AI Camera điểm danh",
      description: "Hệ thống AI tự động nhận diện và điểm danh học sinh"
    },
    {
      src: "/images/truong-hoc/gallery4.png",
      title: "Lớp học thông minh hoàn chỉnh",
      description: "Môi trường học tập tích hợp công nghệ toàn diện"
    }
  ];

  return (
    <section id="demo" className="py-20 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Hình ảnh & Video{" "}
            <span className="text-[#1ca7ec] dark:text-[#ff9c3a]">Demo thực tế</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Khám phá môi trường học tập thông minh qua những hình ảnh và video thực tế
          </p>
        </div>

        {/* Video Demo Card */}
        <div className="mb-12 animate-fade-in">
          <Card className="overflow-hidden shadow-[0_10px_30px_-10px_#233a5e33] dark:shadow-none bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 transition-all duration-500">
            <CardContent className="p-0">
              <div className="relative aspect-video bg-[url(/images/truong-hoc/demo.png)] flex items-center justify-center group cursor-pointer"
                   onClick={() => setShowVideo(true)}>
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 text-center text-[#fafafa]">
                  <div className="w-20 h-20 bg-[#ff9c3a] rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-10 h-10 ml-1" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Demo Lớp học Thông minh</h3>
                  <p className="text-lg opacity-90">Xem video giới thiệu đầy đủ về hệ thống</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <Card 
              key={index}
              className="group overflow-hidden shadow-[0_4px_20px_-2px_#233a5e1a] dark:shadow-none hover:shadow-[0_10px_30px_-10px_#233a5e33] dark:hover:shadow-[0_10px_30px_-10px_#020617] bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800/80 transition-all duration-500 cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 bg-[#233a5e] dark:bg-[#ff9c3a] rounded-full flex items-center justify-center">
                      <ZoomIn className="w-6 h-6 text-[#fafafa]" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-[linear-gradient(to_top,rgba(0,0,0,0.8),transparent)]">
                    <h4 className="text-white font-semibold text-sm mb-1">{image.title}</h4>
                    <p className="text-white/80 text-xs">{image.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Lightbox for Images */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
               onClick={() => setSelectedImage(null)}>
            <div className="relative max-w-4xl max-h-full">
              <Button 
                variant="ghost" 
                size="icon"
                className="absolute -top-12 right-0 text-white hover:bg-[#fafafa33]"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6" />
              </Button>
              <img 
                src={selectedImage}
                alt="Gallery Image"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        )}

        {/* Video Modal */}
        {showVideo && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
               onClick={() => setShowVideo(false)}>
            <div className="relative w-full max-w-4xl aspect-video">
              <Button 
                variant="ghost" 
                size="icon"
                className="absolute -top-12 right-0 text-white hover:bg-[#fafafa33]"
                onClick={() => setShowVideo(false)}
              >
                <X className="w-6 h-6" />
              </Button>
              <div className="w-full h-full bg-[linear-gradient(135deg,#233a5e_0%,#1ca7ec_100%)] rounded-lg flex items-center justify-center">
                <div className="text-center text-[#fafafa]">
                  <div className="w-20 h-20 bg-[#ff9c3a] rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Play className="w-10 h-10 ml-1" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Video Demo</h3>
                  <p className="text-lg opacity-90">Video demo sẽ được tích hợp tại đây</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;