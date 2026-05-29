
import { Badge } from "@/components/ui/badge";
import { Clock, User, ArrowRight } from "lucide-react";
import { newsArticles } from "@/data/newsData";
import Link from "next/link";
import Image from "next/image";

const News = () => {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">

      {/* Hero Section */}
      <section className="relative pt-[160px] pb-[100px] bg-grid-pattern dark:bg-grid-pattern-dark border-b border-slate-100 dark:border-slate-800/60 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] glow-orb rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] glow-orb-cyan rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center space-x-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Link href="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
              <span>/</span>
              <span className="text-slate-600 dark:text-slate-400">Tin tức</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-900 to-blue-900 dark:from-white dark:via-cyan-200 dark:to-blue-400">
              Tin tức & Cập nhật
            </h1>

            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Cập nhật những xu hướng mới nhất trong chuyển đổi số, công nghệ quản lý và hành trình phát triển sản phẩm của Quản trị số.
            </p>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800/40 transition-all duration-300 overflow-hidden flex flex-col group"
              >
                <div className="aspect-video overflow-hidden">
                  <Image
                    width={1200}
                    height={800}
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 text-blue-600 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full">
                      {article.category}
                    </span>
                    <div className="flex items-center text-xs text-slate-400 dark:text-slate-500 font-semibold">
                      <Clock className="h-3 w-3 mr-1" />
                      {article.readTime}
                    </div>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 mb-2 line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed mb-4 line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-semibold">
                      <User className="h-3 w-3" />
                      {article.author}
                    </div>
                    <Link
                      href={`/news/${article.id}`}
                      className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      Đọc thêm
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>

                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-2">
                    {new Date(article.date).toLocaleDateString('vi-VN')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 text-center border-t border-slate-100 dark:border-slate-800/60">
        <div className="max-w-md mx-auto px-4 space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold">
            Nhận thông báo bài viết mới nhất
          </p>
          <Link href="/contact">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-blue-500/10 cursor-pointer">
              Đăng ký nhận tin
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default News;
