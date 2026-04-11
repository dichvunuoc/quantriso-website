"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2, Sparkles, Copy, Check } from "lucide-react";
import { use } from "react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function DemoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const [prompt, setPrompt] = useState("");
  const [contentType, setContentType] = useState("Bài viết chuẩn SEO");
  const [tone, setTone] = useState("Chuyên nghiệp");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const contentTypes = [
    "Bài viết chuẩn SEO",
    "Bài đăng Facebook",
    "Email Marketing",
    "Kịch bản Video ngắn",
    "Thông cáo Báo chí"
  ];

  const tones = [
    "Chuyên nghiệp",
    "Gần gũi, thân thiện",
    "Hài hước, sáng tạo",
    "Trang trọng",
    "Truyền cảm hứng"
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Vui lòng nhập chủ đề hoặc yêu cầu của bạn.");
      return;
    }
    setError("");
    setLoading(true);
    setResult("");

    try {
      const response = await fetch('/api/deepseek-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          contentType,
          tone
        })
      });

      if (!response.ok) {
        let errorMsg = 'Đã có lỗi xảy ra khi tạo nội dung.';
        try {
          const errorData = await response.json();
          errorMsg = errorData.error || errorMsg;
        } catch (e) { }
        throw new Error(errorMsg);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("Không thể đọc luồng dữ liệu từ server.");

      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        let newlineIndex;

        while ((newlineIndex = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, newlineIndex).trim();
          buffer = buffer.slice(newlineIndex + 1);

          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6);
            if (dataStr === '[DONE]') continue;

            try {
              const data = JSON.parse(dataStr);
              const content = data.choices[0]?.delta?.content || "";
              setResult((prev) => prev + content);
            } catch (e) {
              console.error("Lỗi parse chunk", e);
            }
          }
        }
      }
    } catch (err: any) {
      setError(err.message || "Lỗi kết nối đến máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Nếu không phải app QTS AI (20) thì có thể hiển thị cảnh báo, nhưng cứ cho phép demo
  if (id !== "20") {
    return (
      <div className="min-h-screen bg-gray-50 mt-[85px] py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Trang Demo này chỉ dành cho tính năng Sáng tạo nội dung (QTS AI).</h2>
        <Button className="mt-4" onClick={() => window.history.back()}>Quay lại</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-8 px-4 mt-[85px]">
      <div className="max-w-5xl w-full bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden self-start">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.history.back()}
              className="p-2 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                QTS AI Content Creator
              </h1>
              <p className="text-blue-100 text-sm mt-1">Trợ lý AI giúp bạn sáng tạo nội dung trong tích tắc</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">

          {/* Form */}
          <div className="md:col-span-5 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Chủ đề / Yêu cầu của bạn
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none outline-none transition-shadow"
                placeholder="VD: Viết một bài giới thiệu về dịch vụ phần mềm quản lý kho dành cho doanh nghiệp SME..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Loại nội dung
              </label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white"
              >
                {contentTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Giọng điệu (Tone of Voice)
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white"
              >
                {tones.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}

            <Button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-medium shadow-md transition-all hover:shadow-lg rounded-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Đang sáng tạo...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Bắt đầu tạo nội dung
                </>
              )}
            </Button>
            <p className="text-xs text-gray-400 text-center">Powered by QUANTRISO</p>
          </div>

          {/* Result Output */}
          <div className="md:col-span-7 flex flex-col min-h-[500px] border border-gray-200 rounded-xl bg-gray-50 overflow-hidden relative shadow-inner">
            <div className="bg-gray-200 px-5 py-3 border-b border-gray-300 flex justify-between items-center">
              <span className="font-semibold text-sm text-gray-700">Kết quả nội dung</span>
              {result && (
                <button
                  onClick={copyToClipboard}
                  className="text-gray-600 hover:text-blue-600 bg-white px-3 py-1 rounded shadow-sm border border-gray-300 flex items-center text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <><Check className="w-4 h-4 mr-1 text-green-500" /> Đã chép</>
                  ) : (
                    <><Copy className="w-4 h-4 mr-1" /> Copy</>
                  )}
                </button>
              )}
            </div>
            <div className="p-6 flex-1 overflow-y-auto">
              {loading && !result ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 pt-20">
                  <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
                  <p className="text-sm font-medium">AI đang viết phân tích và sáng tạo câu từ...</p>
                </div>
              ) : result ? (
                <div className="prose prose-blue max-w-none text-gray-800 leading-relaxed">
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({node, ...props}) => <p className="mb-4" {...props} />,
                      h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-6 mb-4 text-blue-900 border-b pb-2" {...props} />,
                      h2: ({node, ...props}) => <h2 className="text-2xl font-bold mt-5 mb-3 text-blue-800" {...props} />,
                      h3: ({node, ...props}) => <h3 className="text-xl font-semibold mt-4 mb-2 text-blue-700" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2 text-gray-700" {...props} />,
                      ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2 text-gray-700" {...props} />,
                      li: ({node, ...props}) => <li {...props} />,
                      strong: ({node, ...props}) => <strong className="font-semibold text-gray-900" {...props} />,
                      blockquote: ({node, ...props}) => (
                        <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700 my-4 bg-blue-50 py-3 pr-4 rounded-r-lg" {...props} />
                      ),
                      a: ({node, ...props}) => <a className="text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors" {...props} />,
                    }}
                  >
                    {result + (loading ? ' ▍' : '')}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 pt-20">
                  <FileTextIcon className="w-16 h-16 mb-4 opacity-20" />
                  <p>Nội dung của bạn sẽ xuất hiện ở đây.</p>
                  <p className="text-xs mt-2 text-gray-400">Hãy nhập yêu cầu và nhấn "Bắt đầu tạo nội dung"</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// Simple icon just for UI placeholder
function FileTextIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  );
}
