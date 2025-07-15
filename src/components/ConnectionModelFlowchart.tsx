import React from "react";
import Image from "next/image";

const sectionStyle = "bg-gray-900 text-white rounded-lg p-6 shadow-lg";
const logoGridStyle = "grid grid-cols-4 gap-6 items-center justify-center";

const logos = [
  { src: "/images/logos/codel.png", alt: "CODEL" },
  { src: "/images/logos/sick.png", alt: "SICK" },
  { src: "/images/logos/envrea.png", alt: "ENVREA" },
  { src: "/images/logos/abb.png", alt: "ABB" },
  { src: "/images/logos/siemens.png", alt: "SIEMENS" },
  { src: "/images/logos/horiba.png", alt: "HORIBA" },
  { src: "/images/logos/hach.png", alt: "HACH" },
  { src: "/images/logos/xylem.png", alt: "XYLEM" },
  { src: "/images/logos/swan.png", alt: "SWAN" },
  { src: "/images/logos/in-situ.png", alt: "IN-SITU" },
];

export const ConnectionModelFlowchart = () => {
  return (
    <section className="bg-gray-900 text-white py-16 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Mô hình kết nối iLotusLand</h2>

        {/* Logos */}
        <div className={`${sectionStyle} mb-12`}>
          <h3 className="text-xl font-semibold mb-4">Thiết bị đầu</h3>
          <div className={logoGridStyle}>
            {logos.map((logo, idx) => (
              <Image key={idx} src={logo.src} alt={logo.alt} className="max-h-12 mx-auto" />
            ))}
          </div>
        </div>

        {/* Devices and Cloud */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className={`${sectionStyle} text-center`}>
            <h4 className="font-semibold mb-4">Thiết bị truyền thông</h4>
            <Image src="/images/icons/data-logger.svg" alt="Data logger" className="mx-auto mb-2" />
            <p>Data logger</p>
          </div>
          <div className={`${sectionStyle} text-center`}>
            <h4 className="font-semibold mb-4">Camera</h4>
            <Image src="/images/icons/camera.svg" alt="Camera" className="mx-auto mb-2" />
            <p>Camera</p>
          </div>
          <div className={`${sectionStyle} text-center`}>
            <h4 className="font-semibold mb-4">Máy chủ</h4>
            <Image src="/images/icons/on-premise.svg" alt="On-premise" className="mx-auto mb-2" />
            <p>On-premise</p>
          </div>
          <div className={`${sectionStyle} text-center`}>
            <h4 className="font-semibold mb-4">Cloud</h4>
            <Image src="/images/icons/cloud.svg" alt="Cloud" className="mx-auto mb-2" />
            <p>Cloud</p>
          </div>
        </div>

        {/* Applications */}
        <div className={`${sectionStyle} grid grid-cols-3 md:grid-cols-6 gap-6 text-center`}>
          <div>
            <Image src="/images/icons/data-collection.svg" alt="Thu thập dữ liệu" className="mx-auto mb-2" />
            <p>Thu thập dữ liệu</p>
          </div>
          <div>
            <Image src="/images/icons/camera-check.svg" alt="Kiểm tra Camera" className="mx-auto mb-2" />
            <p>Kiểm tra Camera</p>
          </div>
          <div>
            <Image src="/images/icons/remote-control.svg" alt="Điều khiển từ xa" className="mx-auto mb-2" />
            <p>Điều khiển từ xa</p>
          </div>
          <div>
            <Image src="/images/icons/report.svg" alt="Báo cáo" className="mx-auto mb-2" />
            <p>Báo cáo</p>
          </div>
          <div>
            <Image src="/images/icons/interaction.svg" alt="Phân tích & Tương tác" className="mx-auto mb-2" />
            <p>Phân tích & Tương tác</p>
          </div>
          <div>
            <Image src="/images/icons/utility.svg" alt="Tiện ích" className="mx-auto mb-2" />
            <p>Tiện ích</p>
          </div>
        </div>
      </div>
    </section>
  );
};
