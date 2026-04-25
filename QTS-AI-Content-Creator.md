# Tài Liệu Hướng Dẫn: Trình Bày Đồ Án Tốt Nghiệp Module "QTS AI Content Creator"

Tài liệu này được biên soạn nhằm giúp bạn (sinh viên) hiểu rõ luồng kỹ thuật và cách trình bày đồ án báo cáo tốt nghiệp với giảng viên về phần **Sáng tạo nội dung (AI Content Creator)** trong ứng dụng của mình.

---

## 1. Giới thiệu Tổng quan (Mở đầu phần trình bày)
**Mục đích:** Khi trình bày với giảng viên, bạn cần nêu rõ lý do tại sao ứng dụng cần tính năng này và nó giải quyết bài toán gì.

**Gợi ý trình bày:**
> "Thưa thầy/cô, một trong những khó khăn lớn nhất của các doanh nghiệp SMEs và người bán hàng hiện nay là thiếu ý tưởng và tốn nhiều thời gian để viết nội dung quảng cáo (bài chuẩn SEO, bài đăng Facebook, email marketing,...). Vì vậy, em đã tích hợp module **QTS AI Content Creator** vào hệ thống. Tính năng này cho phép người dùng chỉ cần nhập một vài từ khóa hoặc ý tưởng cơ bản, AI sẽ tự động phân tích và tạo ra các bài viết hoàn chỉnh với giọng điệu mong muốn chỉ trong vài giây."

---

## 2. Kiến trúc & Công nghệ Sử dụng
Bạn cần trình bày rõ các công nghệ đã áp dụng để giảng viên thấy được sự am hiểu sâu về kỹ thuật:

*   **Frontend:** `Next.js App Router`, `React` (Client Components).
*   **Giao diện (UI):** `TailwindCSS` cho styling, thư viện `lucide-react` cho icons.
*   **Hiển thị nội dung Markdown:** Sử dụng thư viện `react-markdown` và `remark-gfm` để format văn bản AI sinh ra một cách rõ ràng, đẹp mắt (có thẻ heading, in đậm, danh sách,...).
*   **Backend (API Server):** Môi trường Next.js API Routes (Node.js backend execution).
*   **AI Engine:** Tích hợp mô hình AI của **DeepSeek** (model `deepseek-chat`) thông qua REST API.
*   **Cơ chế truyền dữ liệu:** Sử dụng **Server-Sent Events (SSE) / Data Streaming** để trả về dữ liệu từng phần theo thời gian thực (real-time giống như ChatGPT) thay vì bắt người dùng chờ toàn bộ nội dung hoàn thành.

---

## 3. Phân tích Luồng Kỹ thuật (Technical Flow)

### Bước 1: Giao diện người dùng (Frontend - file `demo/page.tsx`)
Tại Giao diện, người dùng sẽ cung cấp 3 thông tin chính:
1.  **Chủ đề/Yêu cầu** (`prompt`): Dữ liệu tĩnh như từ khóa, mô tả sản phẩm.
2.  **Loại nội dung** (`contentType`): Bài chuẩn SEO, Post Facebook, Thông cáo báo chí...
3.  **Giọng điệu** (`tone`): Chuyên nghiệp, Hài hước, Truyền cảm hứng...

Khi người dùng bấm nút **Bắt đầu tạo nội dung**, hàm `handleGenerate()` sẽ được gọi. Hàm này thay vì sử dụng fetch API chờ kết quả bình thường, nó sẽ thiết lập một kết nối dạng **Stream** (luồng).

**Điểm cộng kỹ thuật khi báo cáo:**
*   **Xử lý Streaming data:** Sinh viên sử dụng `response.body?.getReader()` kết hợp `TextDecoder` để giải mã luồng byte trả về thành chuỗi văn bản (utf-8).
*   **Tối ưu Trải nghiệm (UX):** Từng ký tự từ AI sinh ra sẽ được cập nhật và render lên UI lập tức thông qua biến state `result`.

### Bước 2: Xử lý Backend và gọi AI API (Backend - file `api/deepseek-content/route.ts`)
Khi Backend nhận được request từ frontend, nó sẽ thực hiện:
1.  **Xác thực và Bảo mật:** Backend kiểm tra body truyền lên, đồng thời sử dụng biến môi trường `DEEPSEEK_API_KEY`. (Giảng viên sẽ đánh giá cao việc thực hiện call API bên thứ 3 ở môi trường Backend thay vì Frontend để bảo mật Token/Key).
2.  **Prompt Engineering (Kỹ thuật thiết kế câu lệnh):** Dùng *System Prompt* để định hướng hệ thống đóng vai trò phù hợp:
    *   *Đóng vai:* "Bạn là một Content Creator & Copywriter chuyên nghiệp..."
    *   *Ràng buộc output:* "Hãy trả về nội dung trực tiếp bằng định dạng Markdown... Tuyệt đối không trả lời lan man". Việc cấu trúc rõ ràng như vậy giúp dữ liệu trả về sẵn sàng cho thư viện `react-markdown` kết xuất (render) thành tài liệu HTML.
3.  **Tương tác DeepSeek API:**
    *   Thực hiện request `POST` đến URL của DeepSeek API.
    *   Thuộc tính **`stream: true`** được bật lên để bắt nền tảng DeepSeek xả dữ liệu dạng luồng.
4.  **Forward Data:** Request Route chuyển tiếp Response từ DeepSeek về ngay cho Frontend dưới dạng event stream với Header `'Content-Type': 'text/event-stream'` và `'Connection': 'keep-alive'`.

### Bước 3: Render kết quả
Thư viện `react-markdown` nhận đoạn mã văn bản liên tục có chứa các ký hiệu định dạng (như `*`, `#`, `-`) và chuyển đổi chúng thành các phần tử DOM thực tế (cây HTML) hiển thị ngay trước mắt người dùng.

---

## 4. Các câu hỏi thường gặp của Giảng viên & Cách trả lời (Q&A Defense)

**Câu hỏi 1: Tại sao em lại chọn mô hình AI của DeepSeek thay vì dùng OpenAI (như ChatGPT)?**
*   **Trả lời:** Dạ thưa thầy/cô, mô hình `deepseek-chat` hiện tại mang lại hiệu suất rất cao, chất lượng ngôn ngữ (đặc biệt là tiếng Việt) cực kỳ tự nhiên không thua kém các mô hình GPT. Hơn thế nữa, **chi phí API (cost) của DeepSeek lại rẻ hơn rất nhiều**, giúp hệ thống tối ưu hóa ngân sách vận hành mà vẫn đảm bảo tính năng sáng tạo nội dung hiệu quả. Về mặt kiến trúc, nó cũng hoàn toàn tương thích (OpenAI-compatible), nên việc tích hợp vào hệ thống diễn ra rất chuẩn mực.

**Câu hỏi 2: Em trình bày em dùng kỹ thuật Streaming. Vậy tại sao phải dùng Streaming (Server-Sent Events) thay vì request API chờ kết quả trả về như truyền thống?**
*   **Trả lời:** Việc bắt AI suy nghĩ và sinh ra những bài báo, kịch bản dài thường sẽ tốn vài chục giây cho đến cả phút tùy độ dài. Nếu dùng API truyền thống, trình duyệt sẽ ở trạng thái chờ quay vòng (loading) rất lâu, làm cho người dùng cảm thấy "sốt ruột", thậm chí dễ gây ra lỗi quá thời gian thao tác (timeout). Việc sử dụng Streaming sẽ hiển thị kết quả từng từ/ký tự ngay khi nó vừa được AI sinh ra, giống với trải nghiệm dùng phiên bản web của ChatGPT, từ đó tối ưu Trải nghiệm người dùng (UX) cực kì tốt.

**Câu hỏi 3: Nếu AI trả về nội dung lộn xộn hoặc chứa mã script độc hại (Cross-Side Scripting - XSS) thì em xử lý hiển thị thế nào?**
*   **Trả lời:** 
    *   Thứ nhất, ở Backend, em kiểm soát rủi ro bằng một *System Prompt* đóng khung định dạng trả về, buộc AI trả ra đúng định dạng ngôn ngữ đánh dấu Markdown và cấm nói lan man. 
    *   Thứ hai, ở Frontend em không tự chèn thẻ trực tiếp vào DOM (như *dangerouslySetInnerHTML*) mà em dùng một React Component là `react-markdown`. Công cụ này mặc định đã dọn dẹp các mã code nguy hiểm và chuyển đổi chuỗi an toàn ra thành giao diện trong JSX ạ.

**Câu hỏi 4: API Key đóng vai trò như chìa khóa nhà của em, em bảo vệ nó thế nào khi public project?**
*   **Trả lời:** Key của DeepSeek (bao gồm tiền nạp trong đó) được thiết lập tại biến môi trường (`.env`). Em không sử dụng biến môi trường tiếp xúc với client, mà em đặt lệnh cấu hình và thực thi gọi gọi hàm hoàn toàn kín trên nền tảng Server (NodeJS Runtime) nằm trong Route Handlers của Next.js `route.ts`. Người truy cập từ console ở Frontend hoàn toàn không thể lấy được mã Key bị giấu đi này.

---

## 5. Mẹo Demo Trực tiếp trên hội đồng (Tips)
*   **Chuẩn bị sẵn bài demo mượt mà (Nhấn mạnh Demo Effect):** Hãy viết 1 yêu cầu cực thú vị, ví dụ: *"Viết một bài thông cáo báo chí giới thiệu phần mềm tích hợp AI, giọng truyền cảm hứng."*
*   **Thao tác chậm & Thuyết minh theo hành động:** Sau khi nhấn nút *Bắt đầu tạo nội dung*, hãy đưa trỏ chuột đến phần văn bản đang chạy từng chữ trên hệ thống và nói lớn: *"Thưa hội đồng, như thầy cô có thể thấy, hệ thống đang Streaming dữ liệu trả về thời gian thực vào frontend của dự án..."*. Hiệu ứng thị giác này rất hút mắt và thể hiện sự chuyên nghiệp.
*   **Thể hiện sự "Linh hoạt":** Chọn nhanh một *Loại nội dung* khác (vd: Kịch bản video Tiktok) cho cùng 1 *Chủ đề* đã gõ, và bấm Generate lại. Thầy cô sẽ ấn tượng vì AI của đồ án rất chiều lòng và tạo ra sự khác biệt nhanh chóng.

Chúc bạn trình bày báo cáo thành công xuất sắc!
