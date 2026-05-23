# HƯỚNG DẪN CẤU TRÚC ĐỒ ÁN TỐT NGHIỆP (DATN)
## Graduation Thesis Structure Guide

---

> **Phiên bản:** 1.0 | **Áp dụng từ:** 2026  
> Tài liệu này dành cho sinh viên thực hiện DATN và giảng viên hướng dẫn, nhằm đảm bảo tính thống nhất trong cấu trúc trình bày và tiêu chí đánh giá.

---

## MỤC LỤC TỔNG QUAN

| Phần | Tiêu đề | Tỷ lệ nội dung gợi ý |
|------|---------|----------------------|
| Trang bìa & Thông tin chung | — | — |
| Lời cam đoan & Lời cảm ơn | — | — |
| Tóm tắt / Abstract | — | — |
| Mục lục, Danh mục hình, Bảng, Ký hiệu | — | — |
| **Introduction** | Giới thiệu | ~8% |
| **Chapter 1** | Concept Development & Planning | ~20% |
| **Chapter 2** | Production / Implementation | ~35% |
| **Chapter 3** | Outcomes, Evaluation & Impact | ~25% |
| **Conclusion** | Kết luận & Hướng phát triển | ~12% |
| Tài liệu tham khảo | References | — |
| **Phụ lục** | Appendices *(bắt buộc với DATN có sản phẩm)* | — |

---

## CÁC TRANG ĐẦU (Front Matter)

### Trang bìa
Gồm: tên trường, khoa/bộ môn, tên đề tài (tiếng Việt và tiếng Anh), họ tên sinh viên, mã số sinh viên, tên giảng viên hướng dẫn, năm thực hiện.

### Lời cam đoan
Sinh viên xác nhận đây là công trình độc lập, không sao chép, và chịu hoàn toàn trách nhiệm về nội dung.

### Lời cảm ơn
Ngắn gọn, trang trọng; đề cập đến giảng viên hướng dẫn, hội đồng, cơ sở hợp tác (nếu có).

### Tóm tắt / Abstract
- **Tiếng Việt:** 250–350 từ. Trình bày vấn đề, mục tiêu, phương pháp, kết quả chính và đóng góp.
- **Tiếng Anh (Abstract):** Dịch tương đương, độ dài tương tự.
- Không trích dẫn tài liệu tham khảo trong phần này.

### Danh mục
- Mục lục (tự động nếu dùng Word/LaTeX)
- Danh mục hình ảnh, sơ đồ
- Danh mục bảng biểu
- Danh mục ký hiệu và viết tắt

---

## INTRODUCTION — GIỚI THIỆU

> **Mục tiêu:** Đặt vấn đề, xác định phạm vi, và dẫn dắt người đọc vào toàn bộ đề tài.

### 1. Bối cảnh và động lực (Background & Motivation)
- Mô tả ngắn gọn lĩnh vực nghiên cứu hoặc ngành công nghiệp liên quan.
- Nêu rõ **vấn đề cốt lõi** (pain point, gap, challenge) mà đề tài hướng đến giải quyết.
- Trích dẫn số liệu, xu hướng thực tiễn hoặc học thuật để củng cố tính cấp thiết.

### 2. Mục tiêu đề tài (Objectives)
Liệt kê 3–5 mục tiêu cụ thể, đo lường được (SMART). Ví dụ:
- Thiết kế và phát triển [sản phẩm/hệ thống] đáp ứng yêu cầu [X].
- Đánh giá hiệu năng/hiệu quả thông qua [phương pháp đo lường cụ thể].

### 3. Phạm vi và giới hạn (Scope & Limitations)
- Phạm vi: đề tài bao gồm những gì, triển khai ở quy mô nào.
- Giới hạn: những yếu tố không được xét đến và lý do (thời gian, nguồn lực, dữ liệu...).

### 4. Đóng góp của đề tài (Contributions)
Trình bày ngắn gọn điểm mới hoặc giá trị thực tiễn mà đề tài mang lại so với các công trình trước.

### 5. Cấu trúc báo cáo (Report Structure)
Mô tả tóm lược nội dung từng chương (1–2 câu mỗi chương).

---

## CHAPTER 1: CONCEPT DEVELOPMENT AND PLANNING
### Phát triển khái niệm và kế hoạch thực hiện

> **Mục tiêu:** Trình bày quá trình tư duy thiết kế ban đầu, khung lý thuyết, phân tích nhu cầu và kế hoạch triển khai có cơ sở.

### 1.1 Tổng quan tài liệu (Literature Review / State of the Art)
- Tóm tắt các nghiên cứu, sản phẩm, hoặc giải pháp liên quan đã có.
- Phân tích điểm mạnh/yếu của từng giải pháp đã tồn tại.
- **Khoảng trống nghiên cứu (Research Gap):** Xác định điều mà các công trình trước chưa giải quyết được, từ đó dẫn dắt sự cần thiết của đề tài này.

### 1.2 Phân tích yêu cầu (Requirements Analysis)
- **Yêu cầu chức năng (Functional Requirements):** Hệ thống/sản phẩm phải làm được gì.
- **Yêu cầu phi chức năng (Non-functional Requirements):** Hiệu năng, bảo mật, khả năng mở rộng, trải nghiệm người dùng, v.v.
- Với DATN có người dùng thực: trình bày kết quả khảo sát, phỏng vấn, hoặc nghiên cứu người dùng.

### 1.3 Lựa chọn phương pháp và công nghệ (Methodology & Technology Selection)
- Trình bày các phương án/công nghệ được cân nhắc.
- Bảng so sánh có tiêu chí rõ ràng.
- Lý giải lựa chọn cuối cùng dựa trên tiêu chí đã đặt ra.

### 1.4 Thiết kế kiến trúc tổng thể (High-Level Architecture / Concept Design)
- Sơ đồ hệ thống, kiến trúc tổng thể, hoặc concept visual (tùy loại DATN).
- Mô tả từng thành phần chính và mối quan hệ giữa chúng.
- Với DATN phần cứng/3D: concept sketches, mood board, brief kỹ thuật.

### 1.5 Kế hoạch thực hiện (Project Plan)
- **Phân rã công việc (Work Breakdown Structure — WBS):** Liệt kê các gói công việc.
- **Lịch trình (Timeline / Gantt Chart):** Biểu đồ Gantt hoặc bảng mốc thời gian quan trọng (milestones).
- **Phân công (if applicable):** Với DATN nhóm, ghi rõ trách nhiệm từng thành viên.
- **Quản lý rủi ro (Risk Management):** Xác định ít nhất 3–5 rủi ro chính, xác suất xảy ra, mức độ ảnh hưởng và biện pháp phòng ngừa/ứng phó.

---

## CHAPTER 2: PRODUCTION / IMPLEMENTATION
### Quá trình sản xuất hoặc triển khai

> **Mục tiêu:** Ghi lại toàn bộ quá trình thực hiện chi tiết, đủ để người khác tái hiện được kết quả.

### 2.1 Môi trường và công cụ phát triển (Development Environment & Tools)
- Phần cứng, phần mềm, framework, thư viện, nền tảng đám mây, thiết bị thử nghiệm.
- Phiên bản cụ thể của mọi thành phần (tạo điều kiện tái lập kết quả).

### 2.2 Thiết kế chi tiết (Detailed Design)
- **Phần mềm/Ứng dụng:** Sơ đồ luồng dữ liệu (DFD), biểu đồ lớp (Class Diagram), biểu đồ trình tự (Sequence Diagram), ERD (nếu có database), thiết kế UI/UX (wireframe → prototype).
- **Phần cứng/3D/Sản phẩm vật lý:** Bản vẽ kỹ thuật chi tiết, danh sách vật liệu (BOM), thông số kỹ thuật từng bộ phận, quy trình lắp ráp.
- **Nghiên cứu/Phân tích:** Chi tiết phương pháp thu thập và xử lý dữ liệu.

### 2.3 Triển khai và sản xuất (Implementation / Production)
Trình bày theo giai đoạn hoặc sprint (nếu áp dụng Agile). Mỗi giai đoạn cần có:
- Mục tiêu của giai đoạn.
- Những gì đã được thực hiện (kèm hình ảnh, code snippet, ảnh chụp thực tế).
- Quyết định kỹ thuật quan trọng được đưa ra và lý do.
- Vấn đề gặp phải và cách giải quyết.

### 2.4 Kiểm thử và xác nhận (Testing & Validation)
- **Chiến lược kiểm thử:** Unit test, integration test, system test, user acceptance test (UAT).
- **Kết quả kiểm thử:** Bảng kết quả, tỷ lệ pass/fail, bug đã phát hiện và đã sửa.
- **Với sản phẩm vật lý:** Kết quả đo đạc, thử nghiệm theo tiêu chuẩn kỹ thuật.

### 2.5 Những thách thức và giải pháp (Challenges & Solutions)
- Ghi lại ít nhất 3–5 thách thức thực sự gặp phải trong quá trình triển khai.
- Mô tả quá trình phân tích vấn đề và giải pháp cuối cùng được chọn.

> **Lưu ý quan trọng:** Mọi source code, bản vẽ, file thiết kế, và tài liệu kỹ thuật đầy đủ **phải được đưa vào Phụ lục**. Chương 2 chỉ trình bày phần giải thích và phân tích — không liệt kê toàn bộ code trong thân báo cáo.

---

## CHAPTER 3: OUTCOMES, EVALUATION, AND IMPACT
### Kết quả, Đánh giá và Tác động

> **Mục tiêu:** Đánh giá khách quan kết quả đạt được, so sánh với mục tiêu ban đầu và phân tích tác động.

### 3.1 Trình bày kết quả (Results Presentation)
- Trình bày kết quả một cách hệ thống, rõ ràng bằng hình ảnh, bảng, biểu đồ.
- Với sản phẩm demo: hình ảnh/video sản phẩm hoạt động, screenshot giao diện.
- Với nghiên cứu: bảng số liệu, đồ thị, kết quả thống kê.

### 3.2 Đánh giá so với mục tiêu (Goal Achievement Evaluation)
Lập bảng đối chiếu từng mục tiêu đã đặt ra ở Introduction với kết quả thực tế:

| Mục tiêu | Tiêu chí đo lường | Kết quả đạt được | Đạt / Chưa đạt |
|----------|-------------------|------------------|-----------------|
| ... | ... | ... | ... |

### 3.3 Phân tích và thảo luận (Analysis & Discussion)
- Giải thích ý nghĩa của các kết quả.
- So sánh với các công trình liên quan đã nêu trong Chapter 1.
- Phân tích nguyên nhân đối với các mục tiêu chưa đạt được (nếu có).

### 3.4 Đánh giá người dùng / Phản hồi thực tế (User Evaluation / Real-world Feedback)
*(Áp dụng khi có người dùng thử nghiệm)*
- Phương pháp thu thập phản hồi (khảo sát, phỏng vấn, A/B test...).
- Tổng hợp phản hồi định lượng (điểm số, tỷ lệ hài lòng) và định tính (nhận xét).
- Phân tích hàm ý từ phản hồi đó.

### 3.5 Tác động và ý nghĩa (Impact & Significance)
- **Tác động học thuật:** Đóng góp cho kiến thức/lý thuyết trong lĩnh vực.
- **Tác động thực tiễn:** Lợi ích mang lại cho người dùng, doanh nghiệp, hoặc xã hội.
- **Tính bền vững và khả năng mở rộng:** Sản phẩm/giải pháp có thể phát triển và duy trì như thế nào.

---

## CONCLUSION AND FUTURE DIRECTIONS
### Kết luận và Hướng phát triển tương lai

> **Mục tiêu:** Tóm lược toàn bộ hành trình, nhìn nhận thành tựu và đề xuất hướng đi tiếp theo.

### 1. Tóm tắt đề tài (Summary)
Tóm lại vấn đề, phương pháp tiếp cận, và kết quả đạt được trong 2–3 đoạn văn súc tích. Không lặp lại chi tiết đã nêu ở các chương trước.

### 2. Kết luận chính (Key Conclusions)
Rút ra 3–5 kết luận quan trọng nhất từ quá trình nghiên cứu và thực hiện. Mỗi kết luận cần:
- Dựa trên bằng chứng cụ thể từ kết quả.
- Kết nối lại với mục tiêu ban đầu.
- Trình bày khẳng định, không mơ hồ.

### 3. Hạn chế của đề tài (Limitations)
Thành thật nhìn nhận những gì đề tài chưa làm được hoặc chưa làm tốt, và giải thích nguyên nhân. Đây là biểu hiện của tư duy phản biện — không phải điểm trừ.

### 4. Hướng phát triển tương lai (Future Directions)
Đề xuất 3–5 hướng phát triển cụ thể, khả thi:
- Cải tiến tính năng hoặc chất lượng sản phẩm hiện có.
- Mở rộng phạm vi ứng dụng.
- Nghiên cứu sâu hơn các vấn đề chưa được giải quyết.
- Tích hợp công nghệ mới.

---

## TÀI LIỆU THAM KHẢO (References)

- Sử dụng **một định dạng trích dẫn nhất quán** xuyên suốt toàn bộ báo cáo (APA 7, IEEE, hoặc theo quy định của khoa/trường).
- Tất cả tài liệu được trích dẫn trong báo cáo **phải** xuất hiện trong danh mục này, và ngược lại.
- Ưu tiên tài liệu học thuật (journal, conference), sách giáo khoa, tài liệu kỹ thuật chính thức.
- Tài liệu web: ghi rõ ngày truy cập.
- **Số lượng tối thiểu gợi ý:** 15–20 tài liệu, trong đó ít nhất 50% là nguồn tiếng Anh.

---

## PHỤ LỤC KỸ THUẬT (Technical Appendices)

---

> ### ⚠ QUY ĐỊNH BẮT BUỘC ĐỐI VỚI DATN CÓ PHÁT TRIỂN SẢN PHẨM
>
> Đối với các DATN thuộc các loại sau, **sinh viên bắt buộc phải nộp đầy đủ phụ lục kỹ thuật** kèm theo báo cáo:
> - Phần mềm / ứng dụng web / ứng dụng di động
> - Thiết kế 3D / mô hình hóa / sản xuất kỹ thuật số
> - Sản phẩm vật lý / mô hình demo / prototype phần cứng
> - Hệ thống nhúng / IoT / thiết bị điện tử
> - Bất kỳ đề tài nào có sản phẩm cụ thể, hữu hình hoặc phần mềm chạy được
>
> **Thiếu phụ lục kỹ thuật sẽ bị trừ điểm hoặc yêu cầu bổ sung trước khi bảo vệ.**

---

### Appendix A — Source Code (Mã nguồn)

**Bắt buộc với:** Phần mềm, ứng dụng web, ứng dụng di động, hệ thống nhúng, script phân tích dữ liệu.

**Yêu cầu:**
- Nộp **toàn bộ source code** dưới dạng:
  - Repository link (GitHub/GitLab — phải public hoặc cấp quyền truy cập cho hội đồng).
  - File nén `.zip` kèm theo đĩa CD/USB hoặc nộp qua hệ thống.
- Code phải **sạch** (đã xóa credential, API key thật, dữ liệu nhạy cảm).
- Bao gồm file `README.md` với hướng dẫn cài đặt và chạy.
- Nếu in trong phụ lục: chỉ in các đoạn code cốt lõi, có chú thích rõ file và dòng.

**Cấu trúc thư mục tối thiểu cần có:**
```
project/
├── README.md           # Hướng dẫn cài đặt & chạy
├── src/                # Source code chính
├── tests/              # Test cases
├── docs/               # Tài liệu kỹ thuật bổ sung
└── requirements.txt    # hoặc package.json, pom.xml, v.v.
```

---

### Appendix B — Bản vẽ kỹ thuật (Technical Drawings)

**Bắt buộc với:** Thiết kế cơ khí, kiến trúc, sản phẩm công nghiệp, thiết kế 3D, mạch điện tử.

**Yêu cầu:**
- Bản vẽ **kích thước thực** theo tiêu chuẩn (ISO, TCVN, hoặc tiêu chuẩn ngành).
- Đối với thiết kế 3D: xuất file `.PDF` từ phần mềm CAD (SolidWorks, AutoCAD, Fusion 360, v.v.) kèm hình chiếu đủ góc nhìn.
- Đối với mạch điện: schematic diagram và PCB layout (nếu có).
- Mỗi bản vẽ phải có: khung tên, tỷ lệ, đơn vị, ngày vẽ, người vẽ.
- Nộp kèm file gốc định dạng phần mềm (`.dwg`, `.sldprt`, `.f3d`, v.v.) trên đĩa/USB.

---

### Appendix C — Nhật ký thiết kế và phát triển (Design & Development Log)

**Bắt buộc với:** Mọi DATN có sản phẩm (khuyến khích tất cả DATN).

**Yêu cầu:**
Ghi lại theo tuần (hoặc theo sprint), mỗi mục bao gồm:

| Tuần/Sprint | Ngày | Công việc thực hiện | Kết quả | Vấn đề gặp phải | Quyết định được đưa ra |
|-------------|------|---------------------|---------|-----------------|----------------------|
| Week 1 | DD/MM/YYYY | ... | ... | ... | ... |

- Nhật ký phải phản ánh **quá trình thực tế** — bao gồm cả những lần thất bại, thay đổi hướng đi.
- Không viết nhật ký "hồi ký" (viết sau khi đã xong) — giảng viên có thể kiểm chứng qua git history hoặc photo log.
- Kèm hình ảnh tiến trình (work-in-progress photos) nếu là sản phẩm vật lý.

---

### Appendix D — Tài liệu hướng dẫn sử dụng (User Manual / Operation Guide)

**Bắt buộc với:** Phần mềm, ứng dụng di động, thiết bị, sản phẩm demo.

**Yêu cầu nội dung:**
1. **Giới thiệu sản phẩm:** Mô tả ngắn và đối tượng người dùng mục tiêu.
2. **Yêu cầu hệ thống / cài đặt:** Môi trường cần thiết để sử dụng.
3. **Hướng dẫn cài đặt / khởi động:** Từng bước, có ảnh chụp màn hình.
4. **Hướng dẫn sử dụng tính năng chính:** Mỗi tính năng có: mô tả, cách sử dụng, ví dụ minh họa.
5. **Xử lý lỗi thường gặp (FAQ / Troubleshooting):** Liệt kê lỗi phổ biến và cách khắc phục.
6. **Thông tin liên hệ hỗ trợ** *(nếu có)*.

**Tiêu chuẩn trình bày:**
- Ngôn ngữ đơn giản, phù hợp với người dùng cuối (không dùng jargon kỹ thuật nếu không cần thiết).
- Có ảnh minh họa cho mỗi bước quan trọng.
- Định dạng PDF hoặc in kèm theo báo cáo.

---

### Appendix E — Tài liệu hỗ trợ khác (Supplementary Materials)

Tùy theo loại DATN, có thể bổ sung:

| Loại tài liệu | Áp dụng cho | Nội dung |
|---------------|-------------|----------|
| **Dataset / Dữ liệu thực nghiệm** | DATN nghiên cứu, AI/ML | File dữ liệu thô và đã xử lý, script tiền xử lý |
| **Kết quả khảo sát** | DATN có người dùng | Mẫu khảo sát gốc, dữ liệu phản hồi thô |
| **Video demo** | Sản phẩm, ứng dụng | Link video YouTube/Drive (không quá 5 phút) |
| **Kết quả kiểm thử chi tiết** | Phần mềm, phần cứng | Log kiểm thử, báo cáo test đầy đủ |
| **Tài liệu kỹ thuật bên thứ ba** | Tích hợp API, thiết bị | Datasheet, API spec được sử dụng |
| **Giấy phép / Bằng chứng thử nghiệm** | Sản phẩm y tế, an toàn | Biên bản thử nghiệm, chứng nhận (nếu có) |
| **File mô hình 3D** | Thiết kế 3D | `.STL`, `.OBJ`, `.STEP` files |

---

## TIÊU CHÍ ĐÁNH GIÁ THỐNG NHẤT

Dành cho **Giảng viên hướng dẫn** và **Hội đồng phản biện**.

### Thang điểm đề xuất (100 điểm)

| Tiêu chí | Điểm tối đa | Mô tả |
|----------|-------------|-------|
| **Nội dung & Chất lượng học thuật** | 35 | Độ sâu nghiên cứu, cơ sở lý thuyết, phân tích |
| **Chất lượng sản phẩm / Kết quả** | 30 | Tính hoàn chỉnh, hoạt động đúng, chất lượng kỹ thuật |
| **Trình bày báo cáo** | 15 | Cấu trúc, logic, ngôn ngữ, hình thức |
| **Phụ lục kỹ thuật** *(DATN có sản phẩm)* | 10 | Đầy đủ, chính xác, có thể tái lập |
| **Bảo vệ & Phản biện** | 10 | Khả năng trình bày, trả lời câu hỏi |

### Checklist kiểm tra trước bảo vệ

**Dành cho sinh viên — tự kiểm tra trước khi nộp báo cáo:**

- [ ] Báo cáo có đầy đủ tất cả các phần theo cấu trúc này
- [ ] Abstract đủ 250–350 từ, có cả bản tiếng Anh
- [ ] Mọi hình ảnh, bảng biểu đều có chú thích và được đề cập trong văn bản
- [ ] Tài liệu tham khảo đúng định dạng, tối thiểu 15 nguồn
- [ ] Đã kiểm tra lỗi chính tả và ngữ pháp
- [ ] *(Với DATN có sản phẩm)* Source code đã được nộp và có thể chạy được
- [ ] *(Với DATN có sản phẩm)* Tài liệu hướng dẫn sử dụng đã hoàn chỉnh
- [ ] *(Với DATN có sản phẩm)* Nhật ký phát triển đã được ghi đầy đủ
- [ ] *(Với DATN thiết kế)* Bản vẽ kỹ thuật đúng tiêu chuẩn đã được nộp kèm
- [ ] Đã demo thử sản phẩm cho giảng viên hướng dẫn ít nhất một lần

---

## LƯU Ý VỀ ĐỊNH DẠNG VĂN BẢN

| Yếu tố | Yêu cầu |
|--------|---------|
| Phông chữ | Times New Roman 13pt hoặc Arial/Calibri 12pt |
| Lề trang | Trên: 2.5cm, Dưới: 2.5cm, Trái: 3.5cm, Phải: 2cm |
| Giãn dòng | 1.5 lines |
| Số trang | Đánh số từ phần Introduction, trang đầu là số 1 |
| Độ dài gợi ý | 60–100 trang (không tính phụ lục) |
| Hình ảnh | Độ phân giải tối thiểu 150 DPI khi in |
| File nộp | `.docx` + `.pdf` (bản in phải từ file PDF) |

---

*Tài liệu này được xây dựng nhằm đảm bảo tính thống nhất trong đào tạo và đánh giá. Các quy định cụ thể của từng khoa/bộ môn có thể bổ sung thêm yêu cầu riêng — sinh viên cần tham khảo thêm hướng dẫn của đơn vị quản lý trực tiếp.*
