import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StagewiseWrapper from "@/components/StagewiseWrapper";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quản Trị Số — Nền Tảng Quản Trị Doanh Nghiệp Số Hàng Đầu Việt Nam",
  description: "Tự động hóa 80% quy trình vận hành. Nền tảng SaaS quản trị doanh nghiệp số toàn diện, chuẩn VAS & Thông tư 200, triển khai trong 48 giờ.",
  keywords: "quản trị số, phần mềm doanh nghiệp, ERP Việt Nam, SaaS Việt Nam, chuyển đổi số, kế toán VAS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                document.documentElement.classList.add('dark');
                try { localStorage.setItem('theme', 'dark'); } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
        <Toaster />
        <StagewiseWrapper />
      </body>
    </html>
  );
}
