import type { KnowledgeTopic, SuggestedQuestion } from '@/lib/onboarding/types';

export const COMPANY_NAME = 'Công ty Demo QTS';

export const ONBOARDING_KNOWLEDGE: KnowledgeTopic[] = [
  {
    id: 'week-one-schedule',
    title: 'Lịch trình onboarding tuần đầu',
    category: 'hr',
    keywords: ['onboarding', 'tuần đầu', 'ngày đầu', 'lịch trình', 'nhân viên mới'],
    content: `**Lịch trình onboarding tuần đầu tại ${COMPANY_NAME}**

- **Ngày 1:** Check-in tại quầy lễ tân (8:30), nhận thẻ nhân viên, laptop và tài khoản email. Buổi sáng: giới thiệu công ty với HR. Buổi chiều: thiết lập môi trường làm việc (Slack, Jira, Google Workspace).
- **Ngày 2:** Gặp quản lý trực tiếp, làm rõ KPI và kỳ vọng 90 ngày đầu. Tham gia buổi training bảo mật thông tin và quy trình nội bộ.
- **Ngày 3:** Shadowing đồng nghiệp cùng team, làm quen quy trình làm việc hàng ngày.
- **Ngày 4:** Buổi workshop văn hóa doanh nướng và giá trị cốt lõi (14:00–16:00, phòng họp A).
- **Ngày 5:** 1-on-1 với buddy được chỉ định, hoàn thành checklist onboarding trên portal HR và phản hồi tuần đầu.`,
  },
  {
    id: 'leave-policy',
    title: 'Quy trình nghỉ phép, OT và chấm công',
    category: 'hr',
    keywords: ['nghỉ phép', 'phép năm', 'ot', 'tăng ca', 'chấm công', 'xin nghỉ', 'nghỉ ốm'],
    content: `**Quy trình nghỉ phép, OT và chấm công**

- **Nghỉ phép năm:** 12 ngày/năm (tăng thêm 1 ngày sau mỗi 3 năm gắn bó). Xin phép trước ít nhất **2 ngày làm việc** trên portal HR → Quản lý duyệt → HR xác nhận.
- **Nghỉ ốm:** Nộp giấy xác nhận bác sĩ trong 48h. Nghỉ không lương cần duyệt trước từ quản lý.
- **OT (tăng ca):** Chỉ thực hiện khi có phê duyệt trước từ quản lý. Ghi nhận trên Jira Timesheet trước 18:00 cùng ngày. Hệ số: ngày thường x1.5, cuối tuần x2, ngày lễ x3.
- **Chấm công:** Check-in/out qua app nội bộ hoặc máy chấm công tại sảnh. Đi muộn >15 phút/lần hoặc >3 lần/tháng sẽ được HR nhắc nhở.`,
  },
  {
    id: 'benefits',
    title: 'Chính sách BHXH, phúc lợi và bảo hiểm',
    category: 'benefits',
    keywords: ['bhxh', 'bảo hiểm', 'phúc lợi', 'sức khỏe', 'thưởng', 'lương'],
    content: `**Chính sách BHXH, phúc lợi và bảo hiểm**

- **BHXH, BHYT, BHTN:** Đóng đầy đủ theo quy định, mức lương đóng BHXH = lương hợp đồng (trong trần quy định).
- **Bảo hiểm sức khỏe:** Gói bảo hiểm bổ sung cho nhân viên chính thức sau thử việc, bao gồm nội trú và ngoại trú (gia đình có thể mua thêm với giá ưu đãi).
- **Thưởng:** Thưởng hiệu suất quý (QPR), thưởng Tết và thưởng dự án theo chính sách công ty.
- **Phúc lợi khác:** Teambuilding 2 lần/năm, sinh nhật công ty, quà sinh nhật cá nhân, hỗ trợ đi lại (xăng xe hoặc vé xe buýt tùy vị trí).`,
  },
  {
    id: 'culture',
    title: 'Giá trị cốt lõi và văn hóa doanh nghiệp',
    category: 'culture',
    keywords: ['văn hóa', 'giá trị', 'cốt lõi', 'ứng xử', 'teamwork', 'demo qts'],
    content: `**Giá trị cốt lõi và văn hóa tại ${COMPANY_NAME}**

**4 giá trị cốt lõi:**
1. **Khách hàng là trung tâm** — mọi quyết định hướng đến giá trị cho khách hàng.
2. **Đổi mới liên tục** — khuyến khích thử nghiệm, học hỏi từ thất bại.
3. **Minh bạch & tin cậy** — giao tiếp thẳng thắn, chia sẻ thông tin đúng lúc.
4. **Hợp tác vì mục tiêu chung** — ưu tiên thành công của team trước cá nhân.

**Văn hóa làm việc:** Môi trường cởi mở, khuyến khích feedback 360°, họp standup hàng ngày 15 phút, retrospective cuối sprint.`,
  },
  {
    id: 'work-policy',
    title: 'Giờ làm việc, WFH và dress code',
    category: 'hr',
    keywords: ['wfh', 'làm từ xa', 'giờ làm', 'dress code', 'trang phục', 'hybrid'],
    content: `**Giờ làm việc, WFH và dress code**

- **Giờ làm việc:** Thứ 2 – Thứ 6, 8:30 – 17:30 (nghỉ trưa 12:00–13:30).
- **WFH (Work From Home):** Tối đa **2 ngày/tuần** sau khi hoàn thành thử việc. Đăng ký trên portal HR trước 17:00 ngày hôm trước. Ngày WFH bắt buộc online trên Slack trong giờ hành chính.
- **Dress code:** Smart casual ngày thường. Thứ 6 có thể mặc thoải mái hơn (Casual Friday). Khi gặp khách hàng/đối tác: trang phục công sở lịch sự.`,
  },
  {
    id: 'it-setup',
    title: 'Quy trình IT: email, laptop và phần mềm',
    category: 'it',
    keywords: ['it', 'laptop', 'email', 'mật khẩu', 'slack', 'jira', 'phần mềm', 'tài khoản'],
    content: `**Quy trình IT: email, laptop và phần mềm**

- **Ngày đầu:** IT cấp laptop (MacBook hoặc Windows tùy phòng ban), thẻ ra vào và tài khoản email @demo.qts.vn.
- **Phần mềm chuẩn:** Google Workspace, Slack, Jira, Confluence, Zoom. Yêu cầu thêm phần mềm qua ticket IT trên portal (phê duyệt quản lý + IT trong 2 ngày làm việc).
- **Bảo mật:** Bật 2FA cho email và Slack. Không chia sẻ mật khẩu. Báo IT ngay nếu mất thiết bị.
- **Hỗ trợ IT:** Gửi ticket tại it@demo.qts.vn hoặc Slack channel #it-support. Thời gian phản hồi mục tiêu: 4 giờ làm việc.`,
  },
  {
    id: 'org-structure',
    title: 'Cơ cấu tổ chức và liên hệ phòng ban',
    category: 'general',
    keywords: ['phòng ban', 'tổ chức', 'cơ cấu', 'liên hệ', 'hr', 'kế toán', 'it'],
    content: `**Cơ cấu tổ chức và liên hệ phòng ban**

- **Ban Giám đốc (BOD):** Điều hành chiến lược.
- **Phòng Kinh doanh (Sales):** Khách hàng doanh nghiệp và đối tác.
- **Phòng Sản phẩm & Kỹ thuật (Product/Engineering):** Phát triển sản phẩm.
- **Phòng Marketing:** Truyền thông và thương hiệu.
- **Phòng Nhân sự (HR):** hr@demo.qts.vn — tuyển dụng, chính sách, phúc lợi.
- **Phòng Tài chính – Kế toán:** finance@demo.qts.vn — lương, thanh toán, hóa đơn.
- **Phòng IT:** it@demo.qts.vn — hạ tầng, thiết bị, quyền truy cập.

Mỗi nhân viên mới được chỉ định **buddy** (đồng nghiệp hỗ trợ) và **quản lý trực tiếp** trong tuần đầu.`,
  },
  {
    id: 'incident-report',
    title: 'Báo cáo sự cố và khiếu nại nội bộ',
    category: 'hr',
    keywords: ['khiếu nại', 'sự cố', 'quấy rối', 'báo cáo', 'an toàn', 'kỷ luật'],
    content: `**Báo cáo sự cố và khiếu nại nội bộ**

- **Khiếu nại lao động / môi trường làm việc:** Gửi email bảo mật tới hr@demo.qts.vn hoặc hotline nội bộ 1900 1234 (ext. 101). HR cam kết phản hồi trong 3 ngày làm việc.
- **Quấy rối / phân biệt đối xử:** Chính sách zero tolerance. Có thể báo trực tiếp HR hoặc qua kênh ẩn danh trên portal HR.
- **Sự cố an toàn / PCCC:** Báo ngay bảo vệ và quản lý tòa nhà. Số khẩn cấp PCCC: 114.
- **Mọi báo cáo được bảo mật** theo quy định nội bộ và pháp luật lao động Việt Nam.`,
  },
];

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    label: 'Tuần đầu làm gì?',
    prompt: 'Lịch trình onboarding tuần đầu của tôi như thế nào?',
  },
  {
    label: 'Xin nghỉ phép',
    prompt: 'Quy trình xin nghỉ phép như thế nào?',
  },
  {
    label: 'Phúc lợi & BHXH',
    prompt: 'Công ty có những chính sách phúc lợi và BHXH gì?',
  },
  {
    label: 'Văn hóa công ty',
    prompt: 'Giá trị cốt lõi và văn hóa doanh nghiệp là gì?',
  },
  {
    label: 'WFH & giờ làm',
    prompt: 'Chính sách WFH và giờ làm việc ra sao?',
  },
  {
    label: 'Thiết lập IT',
    prompt: 'Tôi cần làm gì để thiết lập laptop, email và phần mềm?',
  },
];

export const WELCOME_MESSAGE = `Xin chào! Tôi là **Trợ lý Onboarding** của ${COMPANY_NAME}. Tôi có thể giúp bạn tìm hiểu quy trình, chính sách và văn hóa công ty.

Bạn có thể hỏi tự do hoặc chọn một chủ đề gợi ý bên dưới. Nếu câu hỏi cần xử lý cá nhân, tôi sẽ hướng dẫn bạn liên hệ phòng HR.`;
