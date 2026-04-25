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
      <div className="min-h-screen bg-gray-50 pt-header py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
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
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-6">
          <FormField label="Chủ đề / Yêu cầu của bạn" htmlFor="prompt">
            <Textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-32"
              placeholder="VD: Viết một bài giới thiệu về dịch vụ phần mềm quản lý kho dành cho doanh nghiệp SME..."
            />
          </FormField>

          <FormField label="Loại nội dung" htmlFor="contentType">
            <Select
              id="contentType"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="h-12"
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
              className="h-12"
            >
              {tones.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </FormField>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <Button
            onClick={handleGenerate}
            disabled={loading}
            size="xl"
            className={`w-full ${accent.buttonPrimary}`}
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
          <p className="text-xs text-gray-400 text-center">QUANTRISO</p>
        </div>

        <div className="md:col-span-7 flex flex-col min-h-[500px] border border-gray-200 rounded-xl bg-gray-50 overflow-hidden shadow-inner">
          <div className="bg-gray-200 px-5 py-3 border-b border-gray-300 flex justify-between items-center">
            <span className="font-semibold text-sm text-gray-700">
              Kết quả nội dung
            </span>
            {result && (
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
                aria-label="Sao chép nội dung"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1 text-green-500" />
                    Đã sao chép
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    Sao chép
                  </>
                )}
              </Button>
            )}
          </div>
          <div className="p-6 flex-1 overflow-y-auto">
            {loading && !result ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 pt-20">
                <Loader2 className={`w-10 h-10 animate-spin ${accent.icon}`} />
                <p className="text-sm font-medium">
                  AI đang viết phân tích và sáng tạo câu từ...
                </p>
              </div>
            ) : result ? (
              <div className="prose prose-blue max-w-none text-gray-800 leading-relaxed">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {result + (loading ? " ▍" : "")}
                </ReactMarkdown>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 pt-20">
                <p>Nội dung của bạn sẽ xuất hiện ở đây.</p>
                <p className="text-xs mt-2">
                  Hãy nhập yêu cầu và nhấn &quot;Bắt đầu tạo nội dung&quot;
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppToolShell>
  );
}
