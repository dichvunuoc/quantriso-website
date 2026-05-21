const DEFAULT_BENCHMARK = 48;

export const INDUSTRY_BENCHMARKS: Record<string, number> = {
  'Sản xuất': 45,
  'Bán lẻ & E-commerce': 55,
  'Dịch vụ tài chính': 62,
  'Y tế & Dược phẩm': 50,
  'Giáo dục & Đào tạo': 42,
  'Logistics & Vận tải': 47,
  'Bất động sản': 44,
  'F&B & Nhà hàng': 38,
  'Công nghệ & IT': 72,
  'Tư vấn & Dịch vụ chuyên nghiệp': 58,
  Khác: DEFAULT_BENCHMARK,
};

export function getIndustryBenchmark(industry: string): number {
  return INDUSTRY_BENCHMARKS[industry] ?? DEFAULT_BENCHMARK;
}
