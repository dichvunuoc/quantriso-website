"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import AppToolShell from "@/components/shared/AppToolShell";
import FormField from "@/components/shared/FormField";
import { getAccentClasses } from "@/lib/design-tokens";
import { Loader2, Sparkles, Copy, Check } from "lucide-react";
import { use } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const accent = getAccentClasses("demo");

export default function DemoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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
    "Thông cáo Báo chí",
  ];

  const tones = [
    "Chuyên nghiệp",
    "Gần gũi, thân thiện",
    "Hài hước, sáng tạo",
    "Trang trọng",
    "Truyền cảm hứng",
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
      const response = await fetch("/api/deepseek-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, contentType, tone }),
      });

      if (!response.ok) {
        let errorMsg = "Đã có lỗi xảy ra khi tạo nội dung.";
        try {
          const errorData = await response.json();
          errorMsg = errorData.error || errorMsg;
        } catch {
          // ignore
        }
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

        while ((newlineIndex = buffer.indexOf("\n")) >= 0) {
          const line = buffer.slice(0, newlineIndex).trim();
          buffer = buffer.slice(newlineIndex + 1);

          if (line.startsWith("data: ")) {
            const dataStr = line.slice(6);
            if (dataStr === "[DONE]") continue;

            try {
              const data = JSON.parse(dataStr);
              const content = data.choices[0]?.delta?.content || "";
              setResult((prev) => prev + content);
            } catch {
              // skip malformed chunks
            }
          }
        }
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Lỗi kết nối đến máy chủ."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (id !== "20") {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-header py-12 px-4 text-center transition-colors duration-300">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-slate-100">
          Trang Demo này chỉ dành cho tính năng Sáng tạo nội dung (QTS AI).
        </h2>
        <Button variant="brand" className="mt-4" asChild>
          <Link href={`/he-sinh-thai/cho-ung-dung/${id}`}>Quay lại</Link>
        </Button>
      </div>
    );
  }

  return (
    <AppToolShell
      accentKey="demo"
      title="QTS AI Content Creator"
      subtitle="Trợ lý AI giúp bạn sáng tạo nội dung trong tích tắc"
      maxWidth="6xl"
      contentClassName="p-0 overflow-hidden"
    >
      <div className="flex flex-col md:flex-row min-h-[580px] md:h-[620px] divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
        {/* Left Control Sidebar */}
        <div className="w-full md:w-5/12 lg:w-[35%] bg-slate-50/60 dark:bg-slate-900/15 p-6 flex flex-col justify-between gap-6 overflow-y-auto shrink-0">
          <div className="space-y-5">
            <FormField label="Chủ đề / Yêu cầu của bạn" htmlFor="prompt">
              <Textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-36 resize-none focus-visible:ring-blue-500 dark:focus-visible:ring-blue-400 dark:bg-slate-950/40"
                placeholder="VD: Viết một bài giới thiệu về dịch vụ phần mềm quản lý kho dành cho doanh nghiệp SME..."
              />
            </FormField>

            <FormField label="Loại nội dung" htmlFor="contentType">
              <Select
                id="contentType"
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="h-11 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-400 dark:bg-slate-950/40 font-medium"
              >
                {contentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField label="Giọng điệu" htmlFor="tone">
              <Select
                id="tone"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="h-11 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-400 dark:bg-slate-950/40 font-medium"
              >
                {tones.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </FormField>

            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 text-sm rounded-lg border border-red-100 dark:border-red-900/30 animate-fade-in">
                {error}
              </div>
            )}
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
            <Button
              onClick={handleGenerate}
              disabled={loading}
              size="xl"
              className={`w-full ${accent.buttonPrimary} font-bold rounded-xl cursor-pointer hover:shadow-glow transition-all duration-300`}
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
            <p className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 text-center font-bold">QUANTRISO AI</p>
          </div>
        </div>

        {/* Right Output Panel */}
        <div className="w-full md:w-7/12 lg:w-[65%] flex flex-col h-full bg-white dark:bg-slate-950/10 overflow-hidden">
          {/* Top Actions Bar */}
          <div className="px-6 py-4.5 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center shrink-0 bg-slate-50/20 dark:bg-slate-900/5">
            <span className="font-bold text-sm md:text-base text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400 animate-pulse" />
              Kết quả nội dung
            </span>
            {result && (
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
                aria-label="Sao chép nội dung"
                className="hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors border-slate-200 dark:border-slate-700 font-bold cursor-pointer rounded-lg px-3 py-1.5 flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                    Đã sao chép
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 shrink-0" />
                    Sao chép văn bản
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Output Content Area */}
          <div className="p-6 md:p-8 flex-1 overflow-y-auto">
            {loading && !result ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 space-y-4 pt-16">
                <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full animate-pulse shadow-sm">
                  <Sparkles className="w-8 h-8 animate-spin" />
                </div>
                <div className="text-center space-y-1">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    AI đang viết phân tích và sáng tạo câu từ...
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    Quá trình này có thể mất từ vài giây đến một phút.
                  </p>
                </div>
              </div>
            ) : result ? (
              <div className="prose prose-blue dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {result + (loading ? " ▍" : "")}
                </ReactMarkdown>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 pt-16 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-900/30 border border-dashed border-slate-300 dark:border-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center shadow-inner animate-float">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1.5 max-w-md">
                  <p className="font-bold text-base text-slate-800 dark:text-slate-200">Nội dung của bạn sẽ xuất hiện ở đây.</p>
                  <p className="text-xs md:text-sm text-slate-450 dark:text-slate-400 leading-relaxed">
                    Hãy điền các thông tin yêu cầu ở cột bên trái và nhấn nút <strong className="text-blue-650 dark:text-blue-400 font-bold">&quot;Bắt đầu tạo nội dung&quot;</strong> để trải nghiệm sức mạnh trí tuệ nhân tạo.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppToolShell>
  );
}
