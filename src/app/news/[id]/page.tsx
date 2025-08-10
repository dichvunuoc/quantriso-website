"use client";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { newsArticles } from "@/data/newsData";
import { ArrowLeft, Clock, User, Share2, Bookmark, Heart } from "lucide-react";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import React from "react";
import Image from "next/image";

const NewsDetail = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params); 
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const article = newsArticles.find((article) => article.id === id);

  if (!article) {
    notFound();
  }

  const relatedArticles = newsArticles.filter((a) => a.id !== id).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 mt-[80px]">
      <Header />
      {/* Back Navigation */}
      <div className="bg-white border-b border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/news"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại tin tức
          </Link>
        </div>
      </div>
      {/* Article Header */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <Badge variant="default" className="mb-4">
              {article.category}
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-8">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                {article.author}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                {article.readTime}
              </div>
              <div>
                {new Date(article.date).toLocaleDateString("vi-VN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
            {/* Action Buttons */}
            <div className="flex items-center gap-4 mb-8">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsLiked(!isLiked)}
                className={isLiked ? "text-red-600 border-red-600" : ""}
                type="button"
              >
                <Heart
                  className={`h-4 w-4 mr-2 ${
                    isLiked ? "fill-current" : ""
                  }`}
                />
                Thích
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={isBookmarked ? "text-blue-600 border-blue-600" : ""}
                type="button"
              >
                <Bookmark
                  className={`h-4 w-4 mr-2 ${
                    isBookmarked ? "fill-current" : ""
                  }`}
                />
                Lưu
              </Button>
              <Button variant="outline" size="sm" type="button">
                <Share2 className="h-4 w-4 mr-2" />
                Chia sẻ
              </Button>
            </div>
          </div>
          {/* Featured Image */}
          <div className="aspect-video mb-12 rounded-lg overflow-hidden">
            <Image
              width={1200}
              height={800}
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      {/* Article Content */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
          {/* Tags */}
          <div className="mt-12 pt-8 border-t">
            <h4 className="text-sm font-medium text-gray-900 mb-4">Thẻ:</h4>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag: string, index: number) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Related Articles */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Bài viết liên quan
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.map((relatedArticle) => (
              <div
                key={relatedArticle.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="aspect-video">
                  <Image
                    width={1200}
                    height={800}
                    src={relatedArticle.image}
                    alt={relatedArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <Badge variant="secondary" className="text-xs mb-3">
                    {relatedArticle.category}
                  </Badge>
                  <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {relatedArticle.title}
                  </h4>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {relatedArticle.excerpt}
                  </p>
                  <Link
                    href={`/news/${relatedArticle.id}`}
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    Đọc thêm →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
