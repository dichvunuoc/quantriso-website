import { Calculator, BarChart3, FileText, DollarSign, Building, TrendingUp, Users, Star, ShoppingCart, Search, User, Briefcase, Target, Clock, Shield, Settings, Building2, Calendar, Video, Link, CheckSquare, Repeat, Package, Globe, Image } from "lucide-react";

export interface MiniApp {
  id: number;
  name: string;
  description: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  color: string;
  content: string;
  features: string;
  images: string[];
}

export const MINI_APPS: Record<string, MiniApp[]> = {
  finance: [
    {
      id: 1,
      name: 'Kế toán',
      description: 'Kế toán doanh nghiệp',
      icon: Calculator,
      color: 'bg-blue-500',
      content: `QTS Kế toán là giải pháp quản trị tài chính kế toán đáp ứng đầy đủ nghiệp vụ kế toán theo thông tư 133/2016/TT-BTC và 200/2014/TT-BTC. Phù hợp triển khai cho doanh nghiệp thuộc mọi lĩnh vực, ngành nghề.

QTS Kế toán phiên bản 2020 cải tiến bổ sung nhiều nghiệp vụ/tiện ích thông minh hơn, kết nối linh hoạt với hệ thống quản trị khác tạo thành hệ sinh thái tài chính - kế toán khép kín giúp kế toán tiết kiệm 60% thời gian nhập liệu, 80% thời gian tổng hợp báo cáo. Đặc biệt, phiên bản 2020 được thiết kế theo phong cách mới: dễ sử dụng hơn, đẹp hơn giúp người dùng có trải nghiệm tuyệt vời trong công việc.

KHÔNG CẦN CÀI ĐẶT, chỉ 02 phút đăng ký là sử dụng được ngay.`,
      features: `1. Nhập liệu thông minh
- Tự động lập chứng từ mua hàng, bán hàng từ hóa đơn điện tử, hóa đơn bán hàng...
- Tự động  lập chứng từ thu tiền gửi (ngay khi tiền về tài khoản) và đối trừ công nợ với Khách hàng.
- Tự động hiển thị thông tin của Khách hàng/Nhà cung cấp từ mã số thuế để xuất hóa đơn nhanh và chính xác hơn.
- Tự động thực hiện các công việc định kỳ: lập chứng từ kết chuyển lãi lỗ, tính khấu hao TSCĐ, phân bổ CCDC…
2. Trợ lý kế toán thông minh
- Tự động tổng hợp số liệu lên báo cáo thuế, báo cáo tài chính và tự động phát hiện sai sót trên chứng từ, sổ sách, báo cáo (nếu có) và hướng dẫn cách thức xử lý theo đúng quy định.
- Cảnh báo hàng hóa sắp hết số tồn; sắp hết hạn/quá hạn.
- Nhắc hóa đơn sắp đến hạn/quá hạn thanh toán.
- Nhắc nhở và tự động gửi email đối chiếu công nợ định kỳ với Khách hàng, Nhà cung cấp.
3. Kết nối linh hoạt
- Đã kết nối với hệ thống Tổng Cục Thuế để kê khai, nộp thuế; phần mềm hóa đơn điện tử, bán hàng, nhân sự, ngân hàng… kế thừa thông tin nhập liệu vào sổ sách, báo cáo nhanh chóng, chính xác.
- Sẵn sàng kết nối các hệ thống phần mềm quản trị khác tạo thành hệ sinh thái khép kín dành cho kế toán nhằm nâng cao năng suất làm việc.`,
      images: [],
    },
    {
      id: 2,
      name: 'Kế toán cho HKD',
      description: 'Phần mềm kế toán online...',
      icon: BarChart3,
      color: 'bg-green-500',
      content: `QTS Kế toán cho Hộ Kinh doanh là giải pháp quản trị tài chính kế toán đáp ứng đầy đủ nghiệp vụ kế toán theo thông tư 88/2021/TT-BTC. Phù hợp triển khai cho hộ kinh doanh thuộc mọi lĩnh vực, ngành nghề.

QTS Kế toán phiên bản dành cho Hộ kinh doanh đáp ứng nhiều nghiệp vụ/tiện ích thông minh hơn, kết nối linh hoạt với hệ thống quản trị khác tạo thành hệ sinh thái tài chính - kế toán khép kín giúp kế toán tiết kiệm 60% thời gian nhập liệu, 80% thời gian tổng hợp báo cáo. Đặc biệt, phiên bản dành cho Hộ kinh doanh được thiết kế theo đặc thù của Hộ kinh doanh: giao diện đơn giản, hiển thị trực quan, quy trình rõ ràng, sử dụng thuận tiện, giúp người dùng có trải nghiệm tuyệt vời trong công việc.

KHÔNG CẦN CÀI ĐẶT, chỉ 02 phút đăng ký là sử dụng được ngay.`,
      features: `1. Nhập liệu thông minh
- Tự động tra cứu, kiểm tra, phân tích tính hợp lệ của hóa đơn đầu vào.
- Tự động lập chứng từ mua hàng, bán hàng từ hóa đơn điện tử, hóa đơn bán hàng...
- Tự động hiển thị thông tin của Khách hàng/Nhà cung cấp từ mã số thuế để xuất hóa đơn nhanh và chính xác hơn.
2. Trợ lý kế toán thông minh
- Tự động tổng hợp số liệu lên báo cáo, tờ khai thuế và tự động phát hiện sai sót trên chứng từ, sổ sách, báo cáo (nếu có) và hướng dẫn cách thức xử lý theo đúng quy định.
- Cảnh báo hàng hóa sắp hết số tồn; sắp hết hạn/quá hạn.
- Nhắc hóa đơn sắp đến hạn/quá hạn thanh toán.
- Nhắc nhở thời hạn kê khai, nộp thuế.
3. Kết nối linh hoạt
- Kết nối phần mềm hóa đơn điện tử để xuất hóa đơn đồng thời hạch toán doanh thu nhằm tiết kiệm thời gian nhập liệu, giảm sai sót.
- Kết nối phần mềm bán hàng khác như QTS eShop, QTS Cukcuk, cung cấp đầy đủ bộ giải pháp ưu việt nhất cho hoạt động bán hàng, xuất hóa đơn và kê khai thuế của Hộ, cá nhân kinh doanh.
- Sẵn sàng kết nối với các ứng dụng khác của đơn vị tạo thành hệ sinh thái khép kín nâng cao năng suất làm việc.`,
      images: [],
    },
    {
      id: 3,
      name: 'Chữ ký số',
      description: 'Dịch vụ chữ ký số',
      icon: FileText,
      color: 'bg-purple-500',
      content: `QTS eSign là giải pháp cung cấp chứng thư số đáp ứng đầy đủ quy định pháp luật theo nghị định 130/2018/NĐ-CP của Chính Phủ. Giải pháp cho phép thực hiện ký số trên các văn bản, tài liệu điện tử có tính pháp lý và được chấp nhận trên các hệ thống dịch vụ như: Hóa đơn điện tử, Các dịch vụ về Thuế, Bảo hiểm, Hải quan,...`,
      features: `1. Đăng ký sử dụng, đặt mua và kích hoạt một cách nhanh chóng.
- QTS eSign hỗ trợ khách hàng đăng ký sử dụng đặt mua trên website và kích hoạt một cách nhanh chóng. 
- Tương ứng hỗ trợ các tính năng cho phép khách hàng chủ động thực hiện với các nghiệp vụ về thay đổi, gia hạn, cấp lại, quên PIN,...
2. Tích hợp nhiều phần mềm, công cụ hỗ trợ
- QTS eSign tích hợp với nhiều phần mềm như: Hóa đơn điện tử, kế toán, kê khai thuế,… 
- Giúp khách hàng chỉ cần 1 thao tác để vừa ký và phát hành hóa đơn, kê khai thuế,…Việc ký trở nên rất đơn giản, tiết kiệm thời gian, công sức.`,
      images: [],
    },
    {
      id: 4,
      name: 'Cổng thanh toán',
      description: 'Giải pháp tự động hóa nhà...',
      icon: DollarSign,
      color: 'bg-teal-500',
      content: `Cổng thanh toán JETPAY PAYMENT là giải pháp hỗ trợ tự động nhận thanh toán trực tuyến và trực tiếp tại quầy bằng tất cả các hình thức thanh toán: thẻ nội địa, thẻ quốc tế, ví điện tử, mobile banking,..
Cổng thanh toán JETPAY PAYMENT tích hợp sẵn trong toàn bộ hệ thống sản phẩm của QTS, dễ dàng tích hợp với mọi website và phần mềm ứng dụng khác, giúp tự động hóa quy trình bán hàng - thanh toán - đối soát, xây dựng hệ sinh thái toàn diện, chuyên nghiệp và gia tăng cơ hội bán hàng
Phù hợp với mọi loại hình và ngành nghề kinh doanh`,
      features: `1 Nhận thanh toán tự động
- Chấp nhận tất cả các hình thức thanh toán:Thẻ nội địa, thẻ quốc tế, ví điện tử, mobile banking, QR code, …
- Thẻ nội địa (ATM) của 40 ngân hàng phổ biến
- Thẻ quốc tế VISA, MasterCard, JCB
- Thanh toán bằng cách quét QR-Code từ Mobile banking 30 ngân hàng và 09 ví điện tử
- Thanh toán bằng 03 Ví điện tử hàng đầu VN: Momo, Zalo Pay, Viettel Money
2. Tự động ghi nhận, đối soát
- Tích hợp với các phần mềm liên quan như kế toán, quản lý bán hàng giúp tự động hóa quy trình bán hàng
3. Quản lý dòng tiền mọi lúc, mọi nơi
- Nắm bắt tức thời dòng tiền kinh doanh ngay khi khách hàng thanh toán thành công`,
      images: [],
    },
    {
      id: 5,
      name: 'Ngân hàng điện tử',
      description: 'Kết nối NH điện tử',
      icon: Building,
      color: 'bg-indigo-500',
      content: `Tự động hóa nghiệp vụ ngân hàng ngay trên phần mềm quản lý của doanh nghiệp`,
      features: `Tự động hóa nghiệp vụ ngân hàng ngay trên phần mềm quản lý của doanh nghiệp`,
      images: [],
    },
    {
      id: 6,
      name: 'QTS meInvoice',
      description: 'Hóa đơn điện tử',
      icon: FileText,
      color: 'bg-blue-600',
      content: `Phần mềm hóa đơn điện tử - QTS meInvoice đã đăng ký bản quyền và được Cục bản quyền tác giả cấp ngày 16/10/2018, theo số 5376/2018/QTG, cập nhật đăng ký ngày 03/02/2023 theo số 0739/2023/QTG.

QTS meInvoice là phần mềm hóa đơn điện tử của Công ty cổ phần QTS, đáp ứng đầy đủ nghiệp vụ:

- Phát hành hóa đơn: Lập tờ khai đăng ký thông tin sử dụng, khởi tạo mẫu, phát hành, lưu trữ, truyền dữ liệu hóa đơn điện tử lên cơ quan thuế, xử lý hóa đơn sai sót theo đúng quy định Nghị định 123/2020/NĐ-CP, Thông tư 78/2021/TT-BTC, Quyết định 1450/QĐ-TCT, Quyết định 1510/QĐ-TCT và các văn bản đính chính, sửa đổi, bổ sung liên quan.

- Xử lý hóa đơn: tự động tra cứu, phân tích và kiểm tra thông tin hóa đơn đầu vào, tuân thủ các quy định của Nhà nước về hóa đơn.

QTS meInvoice đã được kết nối với hơn 100 phần mềm kế toán, bán hàng, bệnh viện, xăng dầu và các phần mềm ERP giúp kế thừa thông tin xuất hóa đơn nhanh chóng, chính xác hơn.

Điểm ưu việt của QTS meInvoice:

1. Duyệt, phát hành hóa đơn mọi lúc mọi nơi qua mobile

2. Kết nối với phần mềm kế toán QTS và hơn 100 phần mềm kế toán, bán hàng...khác để phát hành hóa đơn điện tử

3. Kết nối, nhận, truyền, lưu trữ dữ liệu hóa đơn điện tử với hệ thống Cơ quan thuế

4. Xuất hóa đơn hàng loạt cho người mua giúp tiết kiệm thời gian, công sức nhập liệu

5. Tra cứu hóa đơn mọi lúc, mọi nơi qua Internet. Lưu trữ hóa đơn suốt 10 năm tại Trung tâm dữ liệu đạt chuẩn quốc tế Tier 3

6. Tích hợp nền tảng kết nối vay vốn giúp DN tiếp cận với nguồn vốn từ các ngân hàng/tổ chức tài chính uy tín dễ dàng, nhanh chóng hơn

Khách hàng nên chọn QTS meInvoice:

1. Đáp ứng đầy đủ nghiệp vụ hóa đơn theo quy định hiện hành

2. Triển khai dễ dàng: không cần cài đặt, chỉ cần 2 phút đăng ký là bắt đầu sử dụng sản phẩm

3. An toàn bảo mật cao: Trung tâm dữ liệu đạt chuẩn quốc tế Tier 3, hệ thống an ninh thông tin đạt chuẩn quốc tế ISO/IEC 27001, ISO/IEC 27017

4. Tiết kiệm chi phí đầu tư: Không cần đầu tư cơ sở hạ tầng. Tiết kiệm 90% chi phí in ấn, vận chuyển, lưu trữ hóa đơn

5. Chất lượng đạt chuẩn quốc tế: Phát triển sản phẩm theo tiêu chuẩn ISO 9001, CMMI

6. Công nghệ hiện đại: Ứng dụng công nghệ AI hỗ trợ người dùng trong quá trình sử dụng, giải đáp vướng mắc, thực hiện nghiệp vụ.

7. Thương hiệu uy tín: Hơn 30 năm kinh nghiệm - Hơn 100 giải thưởng - Hơn 200.000 tổ chức và hàng triệu cá nhân.

8. Tư vấn tận tình: Tư vấn viên hỗ trợ tận tình 365 ngày/năm với nhiều kênh chatbot, Forum,…`,
      features: `1. Phát hành hóa đơn:
- Đáp ứng đầy đủ nghiệp vụ hóa đơn/vé điện tử có mã/không mã cơ quan thuế, hóa đơn/vé điện tử khởi tạo từ máy tính tiền, biên lai điện tử theo quy định hiện hành (Nghị định 123/2020/NĐ-CP, Thông tư 78/2021/TT-BTC, Thông tư 303/2016/TT-BTC, Quyết định 1450/QĐ-TCT, Quyết định 1510/QĐ-TCT và các văn bản đính chính, sửa đổi, bổ sung liên quan)

- Khởi tạo mẫu hóa đơn/biên lai/vé: Nhanh chóng, tiện lợi với số lượng mẫu phong phú theo từng lĩnh vực, ngành nghề

- Xuất hóa đơn hàng loạt cho người mua: Thuận tiện, dễ dàng, tiết kiệm thời gian công sức

- Tích hợp trực tiếp trên phần mềm kế toán QTS

Xuất hóa đơn điện tử và tự động hạch toán doanh thu vào sổ sách.

Nhận và tự động hạch toán hóa đơn điện tử mua hàng vào sổ sách giúp tiết kiệm hơn 80% thời gian nhập liệu.

- Kết nối với phần mềm kế toán, phần mềm nghiệp vụ của nhà cung cấp khác: Kết nối với các phần mềm kế toán, bán hàng phổ biến kế thừa các thông tin bán hàng để xuất hóa đơn điện tử. Sẵn sàng kết nối với mọi phần mềm quản trị khác (phần mềm bệnh viện, nhà thuốc, siêu thị…) để xuất hóa đơn điện tử

- Phát hành hóa đơn mọi lúc mọi nơi trên mobile: Tức thời, nhanh chóng, tiện lợi. Tránh gián đoạn công tác bán hàng

- Quản trị tình hình sử dụng hóa đơn của công ty: Tổng giá trị hóa đơn đã phát hành, tình hình sử dụng hóa đơn theo thời gian, thống kê nhanh hóa đơn theo trạng thái hóa đơn,…

2. Xử lý hóa đơn:
- Tự động tra cứu hóa đơn: Tra cứu và tải hóa đơn từ email nhận được từ nhà cung cấp, tự động đọc hóa đơn từ file XML, PDF hóa đơn có sẵn, kết nối nhà cung cấp tự động tải và tra cứu hóa đơn. Bên cạnh hóa đơn theo quy định hiện hành, phần mềm đáp ứng đọc file excel tờ khai hải quan đã thông quan, đọc file PDF hóa đơn nhà cung cấp nước ngoài.

- Tự động phân tích và kiểm tra thông tin hóa đơn: kiểm tra các thông tin trên theo quy định hiện hành về hóa đơn, trạng thái hoạt động và rủi ro của người bán – đảm bảo tính hợp pháp, hợp lệ của hóa đơn.

- Tự động đồng bộ với phần mềm kế toán QTS: Tự động đồng bộ dữ liệu với phần mềm kế toán, giúp tiết kiệm thời gian nhập liệu thủ công, tránh sai sót phát sinh.

- Tự động lưu trữ và quản lý hóa đơn tập trung: Toàn bộ hóa đơn được lưu trữ tập trung trên cùng một địa chỉ duy nhất giúp kế toán dễ dàng tìm kiếm, quản lý hóa đơn.`,
      images: [],
    },
    {
      id: 7,
      name: 'Kế toán cho HTX',
      description: 'Phần mềm kế toán online...',
      icon: TrendingUp,
      color: 'bg-green-600',
      content: `QTS Kế toán Hợp tác xã là giải pháp quản trị tài chính – kế toán chuyên biệt cho các Hợp tác xã, đáp ứng đầy đủ nghiệp vụ kế toán theo Thông tư 71/2024/TT-BTC. Phù hợp với mọi loại hình Hợp tác xã, từ nông nghiệp, thương mại, dịch vụ đến công nghiệp và xây dựng.

QTS Kế toán Hợp tác xã đáp ứng nhiều nghiệp vụ/tiện ích thông minh hơn, giúp tự động hóa quy trình kế toán, kết nối linh hoạt với hệ thống quản lý khác, tạo nên hệ sinh thái tài chính – kế toán khép kín. Nhờ đó, kế toán có thể:

- Tiết kiệm 60% thời gian nhập liệu, nhờ tính năng đồng bộ với các phần mềm bán hàng, đồng bộ hóa đơn, đối chiếu công nợ, ghi nhận doanh thu – chi phí tự động.

- Giảm 80% thời gian lập báo cáo, với hệ thống báo cáo tài chính, thuế, quản trị trực quan, dễ dàng xuất dữ liệu theo yêu cầu.

Đặc biệt, QTS Kế toán Hợp tác xã được thiết kế theo đặc thù của Hợp tác xã: giao diện thân thiện, quy trình rõ ràng, dễ sử dụng, ngay cả với kế toán không chuyên.

KHÔNG CẦN CÀI ĐẶT, chỉ mất 02 phút đăng ký là có thể sử dụng ngay!`,
      features: `1. Nhập liệu thông minh
- Tự động tra cứu, kiểm tra, phân tích tính hợp lệ của hóa đơn đầu vào.
- Tự động lập chứng từ mua hàng, bán hàng từ hóa đơn điện tử, hóa đơn bán hàng...
- Tự động hiển thị thông tin của Khách hàng/Nhà cung cấp từ mã số thuế để xuất hóa đơn nhanh và chính xác hơn.
2. Trợ lý kế toán thông minh
- Tự động tổng hợp số liệu lên báo cáo, tờ khai thuế và tự động phát hiện sai sót trên chứng từ, sổ sách, báo cáo (nếu có) và hướng dẫn cách thức xử lý theo đúng quy định.
- Cảnh báo hàng hóa sắp hết số tồn; sắp hết hạn/quá hạn.
- Nhắc hóa đơn sắp đến hạn/quá hạn thanh toán.
- Nhắc nhở thời hạn kê khai, nộp thuế.
3. Kết nối linh hoạt
- Kết nối phần mềm hóa đơn điện tử để xuất hóa đơn đồng thời hạch toán doanh thu nhằm tiết kiệm thời gian nhập liệu, giảm sai sót.
- Kết nối phần mềm bán hàng khác như QTS eShop, QTS Cukcuk, cung cấp đầy đủ bộ giải pháp ưu việt nhất cho hoạt động bán hàng, xuất hóa đơn và kê khai thuế của Hợp tác xã.
- Sẵn sàng kết nối với các phần mềm khác của Hợp tác xã tạo thành hệ sinh thái khép kín nâng cao năng suất làm việc.`,
      images: [],
    },
  ],
  business: [
    {
      id: 8,
      name: 'Marketing',
      description: 'Tự động hóa Marketing',
      icon: BarChart3,
      color: 'bg-red-500',
      content: `QTS aiMarketing là nền tảng Marketing Automation, giúp tự động hóa các chiến dịch marketing, thu hút khách hàng tiềm năng, nuôi dưỡng và chuyển đổi họ thành khách mua hàng.

- Tự động thu thập và quản lý khách hàng tiềm năng (Lead Management)

- Tạo các Form hứng lead cài cắm trên các kênh phân phối: Website, blog, landing page...

- Thấu hiểu insight khách hàng & marketing cá nhân hóa theo hành trình của từng khách hàng

- Email Marketing tự động và cá nhân hóa, 90% vào inbox, hạn chế spam

- Landing Page chuyên nghiệp với 100+ template sẵn có

- Workflow – Kịch bản tự động, bám đuổi đa kênh: Email, SMS, Zalo OA

- Tự động đồng bộ chi phí quảng cáo từ Facebook/Google

- Báo cáo doanh số, chi phí, ROI, hiệu quả chi tiết từng chiến dịch marketing`,
      features: `Tính năng	Tác dụng
1. Email Marketing	Đa dạng mẫu email có sẵn; thiết kế bằng thao tác kéo thả đơn giản; giúp marketers gửi email hàng loạt dễ dàng; hạn chế tình trạng spam; nâng cao tỷ lệ mở, tỷ lệ click; khai thác tối đa hiệu quả email marketing
2. Thiết kế landing page	Tự thiết kế Landing Page nhanh chóng, dễ dàng và bắt mắt với tính năng kéo thả đơn giản. Gia tăng tỷ lệ chuyển đổi – Không cần Code – Không cần biết lập trình
3. Tạo Form thu lead	Cho phép tạo các form thu thập thông tin khách hàng đặt tại website, landing page… tạo phễu thu hút khách hàng
4. Quản lý data	Cập nhật toàn bộ data từ mọi nguồn về quản lý tập trung, tránh phân mảnh, thất thoát dữ liệu. Data có thể chia nhỏ theo hành trình khách hàng để dễ dàng cá nhân hóa chăm sóc.
5. Báo cáo	Tổng hợp 20+ báo cáo hiệu quả marketing đa chiều – chính xác – tự động – real time giúp tối ưu hoạt động thu hút, nuôi dưỡng, và chuyển đổi khách hàng tiềm năng
6. Khả năng kết nối	Liên thông dữ liệu với phần mềm CRM theo dõi khách hàng, mở rộng kết nối các kênh chăm sóc: SMS, Zalo, Facebook,...
`,
      images: [],
    },
    {
      id: 9,
      name: 'CRM',
      description: 'Quản lý KH, bán hàng',
      icon: Users,
      color: 'bg-blue-500',
      content: `QTS CRM hỗ trợ doanh nghiệp quản lý khách hàng 360 độ, tối ưu hóa quy trình bán hàng, gia tăng năng suất đội ngũ kinh doanh và tăng trưởng doanh thu.

Với chi phí hợp lý, tính năng đa dạng và phù hợp thị trường Việt Nam, QTS CRM đặc biệt giúp CEO, chủ doanh nghiệp:

- Thấu hiểu khách hàng và sức khỏe doanh nghiệp với cái nhìn 360 độ về khách hàng và hoạt động kinh doanh
- Quản lý data khách hàng bảo mật, tập trung, khai thác triệt để data khách hàng, không thất thoát.
- Quản lý đội ngũ kinh doanh, nhờ phân phối tự xa với ứng dụng di động
- Quản lý đơn hàng, tồn kho, công nợ dễ dàng nhờ tích hợp với kho và kế toán
- Ra quyết định dựa trên dữ liệu với báo cáo chi tiết về doanh thu, hiệu suất, hoặc xu hướng khách hàng theo thời gian thực.
- API email marketing, tổng đài voice IP, SMS brand name, mạng xã hội, sàn TMĐT, đơn vị vận chuyển,…
- Tặng miễn phí trợ lý AI QTS AVA, hỗ trợ 24/7 mọi hoạt động kinh doanh
`,
      features: `Tính năng	Tác dụng
1. Quản lý khách hàng	Lưu trữ và quản lý thông tin khách hàng tập trung, an toàn, bảo mật; giúp doanh nghiệp thấu hiểu khách hàng và chăm sóc khách hàng hiệu quả
2. Quản lý đơn hàng	Lên đơn dễ dàng, nhờ tra cứu tồn kho, công nợ theo thời gian thực; hạn chế sai sót, trùng lặp dữ liệu từ liên thông phần mềm kế toán; tích hợp với đơn vị vận chuyển, quản lý tình trạng xử lý đơn hàng
3. Quản lý đội sales	Giao mục tiêu và theo dõi tình hình thực hiện mục tiêu; giám sát hoạt động chăm sóc khách hàng; đánh giá năng suất nhân viên; quản lý đội sales đi thị trường
4. Quản lý khuyến mại	Đáp ứng 40+ loại khuyến mại, tích điểm, trả thưởng giúp doanh nghiệp giữ chân khách hàng, chiếm lĩnh thị trường
5. Quản lý bảo hành, bảo trì	Quản lý thông tin bảo hành hàng hóa; dễ dàng tra cứu thời gian bảo hành và tình trạng xử lý các yêu cầu bảo hành, bảo trì
6. Mobile app	Phiên bản Mobile thuận tiện; dễ dàng quản lý thông tin khách hàng, tra cứu tồn kho - lên đơn nhanh chóng; xem báo cáo tình hình kinh doanh ở bất cứ đâu
7. Liên thông kế toán - bán hàng	Đồng bộ dữ liệu khách hàng, tồn kho, hóa đơn với phần mềm Kế toán. Tiết kiệm thời gian nhập liệu, tránh sai sót, chăm sóc khách hàng nhanh chóng
8. Báo cáo bán hàng	80+ báo cáo tình hình kinh doanh đa chiều, tự động về doanh số, khách hàng, thị trường, năng suất nhân viên giúp nhà quản lý ra quyết định chính xác.
`,
      images: [],
    },
    {
      id: 10,
      name: 'Khuyến mại',
      description: 'Quản lý khuyến mại',
      icon: Star,
      color: 'bg-purple-500',
      content: `Phần mềm QTS Khuyến mại giúp doanh nghiệp quản lý hiệu quả hơn 20 loại chương trình khuyến mại nhằm tăng trưởng doanh thu, giữ chân khách hàng, tiết kiệm tối đa thời gian và chi phí vận hành.`,
      features: `1. Tự động áp dụng 20+ chương trình khuyến mại, không cần tính toán thủ công, tránh sai sót số liệu
- Hỗ trợ 20+ loại khuyến mại phổ biến như chiết khấu %, chiết khấu tiền, tặng hàng...
- Thiết kế chương trình khuyến mại cho từng đối tượng khách hàng khác nhau
- Áp dụng nhiều chương trình khuyến mại cùng một lúc
2. Quản lý tập trung, tra cứu đơn giản, thông tin tức thời
- Dễ dàng tra cứu thông tin của tất cả các chương trình khuyến mại
- Loại bỏ rủi ro “tranh thủ” khuyến mại để tư lợi cá nhân
- Dễ dàng áp dụng các chương trình khuyến mại ở mobile app
3. Hệ thống báo cáo trực quan, đa dạng
- Đánh giá hiệu quả các chương trình Khuyến mại thông qua số liệu doanh thu chi tiết.
- Thông tin tức thời, đầy đủ, chính xác`,
      images: [],
    },
    {
      id: 11,
      name: 'Cửa hàng',
      description: 'Quản lý cửa hàng',
      icon: ShoppingCart,
      color: 'bg-indigo-500',
      content: `QTS eShop – Nền tảng quản lý bán hàng đa kênh

QTS eShop là giải pháp quản lý bán hàng đa kênh từ kênh offline (tại cửa hàng) cho đến các kênh online (Facebook, Zalo, Shopee, Lazada, Sendo, Website, …)
Giúp quản lý hàng hóa, tồn kho, đơn hàng, doanh thu, khách hàng toàn diện và tập trung tại 1 nơi, từ đó việc quản lý trở nên dễ dàng và nhanh chóng hơn bao giờ hết.`,
      features: `Bán tại cửa hàng
Tạo đơn và tính tiền nhanh chóng
Kết nối các thiết bị bán hàng như máy in, máy quét mã vạch
Nhận và xử lý các đơn từ kênh online
Quản lý đơn, doanh thu, tồn kho, lợi nhuận tức thời
Bán hàng online
Kết nối và bán hàng trên các kênh online phổ biến nhất hiện nay như: Facebook, Zao, Shopee, Lazada, Sendo, …
Tự động hóa quy trình xử lý đơn hàng, thống kê hàng hóa, gửi đơn đến các đơn vị vận chuyển GHN, GHTK, Viettel Post, …
Liên kết và tự động cập nhật thay đổi về thông tin hàng hóa và tồn kho lên tất cả các kênh bán hàng
Tính năng hỗ trợ bán hàng: Chốt đơn livetreams, Chatbot, Gửi tin nhắn chăm sóc khách hàng
Trang đặt hàng
Giao diện đẹp mắt, tùy chỉnh các thông tin hiển thị, đồng bộ hàng hóa trực tiếp từ danh mục hàng hóa
Tích hợp liên kết với các đơn vị vận chuyển, Ví điện tử giúp khách hàng mua và thanh toán trực tiếp trên trang
Báo cáo thống kê doanh thu từ trang, đơn gửi về cửa hàng tức thời
Quản lý thành viên
Chính sách nâng/hạ hạng thẻ theo điểm, tổng doanh thu, áp dụng khuyến mại/ưu đãi cho khách hàng theo hạng thẻ
Chính sách tích và đổi điểm theo tỷ lệ và từng hạng thẻ
Quản lý và phát hành Mã ưu đãi
Tích hợp với các đơn vị cung cấp SMS Marketing như VHT, Viettel, … để gửi SMS chăm sóc khách hàng, Mã ưu đãi.
Tích hợp kế toán
Tích hợp và chuyển dữ liệu bán hàng, mua hàng, thu chi sang phần mềm kế toán QTS: QTS ACT, SME.NET
Tích hợp, xuất hóa đơn điện tử meInvoice
Báo cáo chi tiết, trực quan
Báo cáo bán hàng: Tổng hợp bán hàng theo ngày, chi tiết doanh thu theo hóa đơn và mặt hàng, so sánh doanh thu mặt hàng, doanh thu theo từng cửa hàng, …
Báo cáo kho: Chi tiết nhập xuất tồn kho, xuất nhập kho theo từng loại, thời gian lưu kho, …
Báo cáo công nợ: Chi tiết công nợ khách hàng theo mặt hàng, công nợ nhà cung cấp
Báo cáo quỹ tiền: Chi tiết tình hình thu chi, bảng kê thu chi.
Báo cáo lợi nhuận: Cung cấp lợi nhuận kinh doanh của cửa hàng, so sánh với các kỳ trước, lợi nhuận theo từng mặt hàng.`,
      images: [],
    },
  ],
  hr: [
    {
      id: 12,
      name: 'Bộ giải pháp Quản trị',
      description: 'Giải pháp quản trị nguồn nhân lực',
      icon: Building,
      color: 'bg-orange-500',
      content: `QTS HRM là nền tảng quản trị nhân sự toàn diện tích hợp AI, hỗ trợ doanh nghiệp tự động hóa mọi nghiệp vụ nhân sự trên một hệ thống đồng bộ.

Từ quản lý thông tin nhân sự, tuyển dụng, chấm công, tính lương, bảo hiểm, thuế TNCN đến đánh giá và quản trị mục tiêu, QTS HRM mang đến quy trình quản trị nhân sự hiện đại, minh bạch và hiệu quả.

Với giao diện thân thiện và khả năng tích hợp cao với phần mềm kế toán, CRM, ERP, QTS HRM không chỉ tiết kiệm thời gian và chi phí cho bộ phận nhân sự mà còn nâng cao trải nghiệm cho nhân viên.

Dữ liệu được cập nhật theo thời gian thực và các báo cáo hỗ trợ lãnh đạo đưa ra quyết định nhân sự chính xác. Bên cạnh đó, phần mềm còn giúp doanh nghiệp tuân thủ đầy đủ các quy định pháp luật về lao động, bảo hiểm và thuế, góp phần xây dựng một môi trường làm việc chuyên nghiệp và bền vững.

Lợi ích cho doanh nghiệp
Tiết kiệm thời gian và chi phí quản lý nhân sự
Tăng tính minh bạch, chính xác trong tính công lương
Giúp lãnh đạo ra quyết định nhanh chóng nhờ dữ liệu tập trung và trực quan
Tối ưu quản lý nhân sự theo mô hình hiện đại, linh hoạt`,
      features: `QTS HRM gồm nhiều phân hệ chuyên biệt đáp ứng các nghiệp vụ khác nhau của phòng nhân sự, tất cả được kết nối và đồng bộ chặt chẽ.

QTS Tuyển Dụng: Tạo website tuyển dụng chuyên nghiệp, đăng tin đa kênh, lọc hồ sơ thông minh, quản lý tương tác ứng viên, xây dựng talent pool và theo dõi hiệu quả chiến dịch.

QTS Thông Tin Nhân Sự: Lưu trữ hồ sơ điện tử, theo dõi biến động nhân sự, nhắc hạn hợp đồng, quản lý khen thưởng - kỷ luật và báo cáo tình hình nhân sự tổng quan.

QTS Nhân Viên: Ứng dụng mobile giúp nhân viên tra cứu công, lương, thông tin cá nhân và thực hiện thủ tục nhân sự dễ dàng.

QTS Chấm Công: Kết nối máy chấm công vân tay, nhận diện khuôn mặt, tổng hợp công theo ca, thiết lập quy định thời gian làm việc, quản lý đơn từ.

QTS Tiền Lương: Tính lương theo thời gian, KPI, doanh thu, sản phẩm, kết nối dữ liệu chấm công, tính thưởng phạt – bảo hiểm, hỗ trợ chi trả qua ngân hàng và xuất báo cáo lương.

QTS BHXH: Kê khai bảo hiểm điện tử theo đúng quy định, theo dõi quá trình đóng bảo hiểm và đồng bộ với hồ sơ nhân sự.

QTS Thuế TNCN: Tự động lập tờ khai thuế từ dữ liệu tiền lương, hỗ trợ nộp thuế online, cập nhật đầy đủ biểu mẫu theo quy định hiện hành.`,
      images: [],
    },
    {
      id: 13,
      name: 'Đánh giá',
      description: 'Đánh giá nhân sự',
      icon: Star,
      color: 'bg-yellow-500',
      content: `QTS Đánh Giá giúp doanh nghiệp xây dựng quy trình đánh giá nhân sự toàn diện, phù hợp với đặc thù từng phòng ban, vị trí. Với sự hỗ trợ của phần mềm, nhà quản trị sẽ nắm bắt rõ năng lực, hiệu suất làm việc của từng cá nhân, từ đó đưa ra các quyết định khen thưởng, đào tạo hay thăng tiến một cách công bằng và chính xác.

Tính năng nổi bật của QTS Đánh Giá
- Thiết lập đa dạng các kỳ đánh giá theo tháng, quý, năm hoặc theo từng chiến dịch riêng, tùy theo nhu cầu tổ chức từng doanh nghiệp.
- Linh hoạt phương pháp đánh giá như ASK, Khung năng lực, KPI, Performance Review
- Tùy chỉnh bộ tiêu chí và trọng số theo phòng ban, vị trí hoặc cấp bậc, cùng hệ số điểm rõ ràng, minh bạch.
- Quy trình đánh giá tự động, minh bạch: Phần mềm tự động gửi thông báo đến các bên tham gia đánh giá, theo dõi tiến độ, tổng hợp kết quả.
- Báo cáo phân tích toàn diện: Tổng hợp kết quả đánh giá nhân sự chi tiết, phân nhóm theo thời gian thực, xuất báo cáo biểu đồ, hỗ trợ ra quyết định quản trị nhân sự.

Lợi ích khi sử dụng QTS Đánh Giá
- Chuẩn hóa và tự động hóa quy trình đánh giá
- Đảm bảo đánh giá minh bạch, công bằng và nhất quán
- Nâng cao trách nhiệm và động lực làm việc cho nhân viên
- Hệ tổ liên kết hoàn chỉnh đào tạo, phát triển nhân sự dựa trên kết quả đánh giá
- Là cơ sở để khen thưởng, điều chuyển, thăng tiến một cách hợp lý

QTS Đánh Giá thuộc Bộ Giải Pháp Quản Trị Nhân Sự Toàn Diện QTS HRM`,
      features: `Đa dạng phương pháp đánh giá, kết hợp linh hoạt
- Áp dụng được nhiều phương pháp đánh giá khác nhau theo từng bộ phận, vị trí làm việc: Đánh giá năng lực (ASK, Khung năng lực), Đánh giá năng suất (KPI, Performance Review).
- Dễ dàng xây dựng danh mục mục tiêu công việc hoặc thiết lập khung năng lực theo từng level, mẫu khảo sát… theo từng vị trí công việc hoặc bộ phận phòng ban.

Thiết lập kỳ đánh giá theo nhu cầu
- Thiết lập kỳ đánh giá định kỳ cho một bộ phận phòng ban hoặc 1 vị trí công việc linh hoạt theo tuần, tháng, quý, vụ, năm hoặc lịch ngẫu nhiên.
- Thiết kế quy trình đánh giá theo nhu cầu: Tự đánh giá, Quản lý đánh giá, Đánh giá 360.
- Thiết lập tự động nhắc nhở nhân viên khi đến kỳ đánh giá.

Kết nối ứng dụng khác
- Kết nối linh hoạt với hệ thống quản lý nhân sự, bán hàng, công việc để tự động lấy dữ liệu đánh giá, phục vụ lưu trữ hồ sơ, công tác quản trị và hoạch định nhân sự.`,
      images: [],
    },
    {
      id: 14,
      name: 'Tuyển dụng',
      description: 'Quản lý tuyển dụng',
      icon: Search,
      color: 'bg-blue-500',
      content: `QTS Tuyển Dụng số hóa toàn bộ quy trình tuyển dụng, từ đăng tin, thu thập hồ sơ đến tổ chức phỏng vấn và đánh giá ứng viên. Giải pháp này đặc biệt hữu ích cho các doanh nghiệp muốn nâng cao chất lượng tuyển dụng, tiết kiệm thời gian và thu hút nhân tài phù hợp với văn hóa và chiến lược phát triển.

Tính năng nổi bật của QTS Tuyển Dụng
- Đăng tin tuyển dụng đa kênh: Tự động đăng tin lên các nền tảng tuyển dụng phổ biến như VietnamWorks, TopCV, LinkedIn, Facebook… chỉ với vài thao tác.
- Quản lý hồ sơ tập trung: Hồ sơ ứng viên được lưu trữ, phân loại nhanh chóng ngay trên phần mềm.
- Dễ dàng thiết lập quy trình tuyển dụng riêng cho từng vị trí: lọc hồ sơ – test – phỏng vấn – gửi offer – nhận việc.
- Tương tác với ứng viên: Gửi email thông báo kết quả phỏng vấn, nhắn nhủ ứng viên, lịch hẹn… dễ dàng và nhanh chóng qua các bên liên quan.
- Tích hợp AI: Hệ thống AI đọc và nhập liệu CV tự động, gợi ý các ứng viên phù hợp với vị trí tuyển dụng, so sánh hồ sơ ứng viên.
- Báo cáo & phân tích hiệu quả tuyển dụng: Thống kê chi tiết chi phí tuyển dụng, lý do chuyển đổi, thời gian tuyển và chất lượng ứng viên.

Lợi ích cho doanh nghiệp
- Rút ngắn thời gian tuyển dụng
- Tăng chất lượng ứng viên và trải nghiệm ứng viên
- Dự báo hiệu quả tuyển dụng minh bạch, rõ ràng
- Giảm thiểu sai sót trong tuyển dụng nhờ quy trình thông minh`,
      features: `Lập kế hoạch tuyển dụng
- Tạo và quản lý các đợt tuyển dụng
- Kiểm soát tiến độ tuyển dụng

Thu hút ứng viên
- Ứng dụng AI soạn mô tả công việc với trợ lý QTS AVA
- Tạo tin tuyển dụng nhanh chóng
- Kết nối Facebook và LinkedIn giúp dễ dàng đăng tin tuyển dụng và lấy hồ sơ ứng viên chỉ với một nút nhấn
- Tự động lấy hồ sơ ứng viên chất lượng từ các sàn tuyển dụng
- Tự động tổng hợp hồ sơ ứng viên từ các kênh tuyển dụng về chung một hệ thống duy nhất

Đánh giá, lựa chọn ứng viên
- Tự động nhập liệu hồ sơ ứng viên đa định dạng
- Tự gợi ý ứng viên tài năng
- Tự động sàng lọc hồ sơ, sắp xếp lịch phỏng vấn và thông báo kết quả cho ứng viên
- Tổ chức thi tuyển, phỏng vấn online và tự động cập nhật kết quả tức thời

Báo cáo tuyển dụng
- Báo cáo tỷ lệ chuyển đổi ứng viên theo từng phòng ban và vị trí
- Thống kê và phân tích số lượng ứng viên theo kênh
- Báo cáo chi phí, hiệu quả tuyển dụng`,
      images: [],
    },
    {
      id: 15,
      name: 'Thông tin nhân sự',
      description: 'Hồ sơ nhân sự',
      icon: User,
      color: 'bg-green-500',
      content: `QTS Thông Tin Nhân Sự là phần mềm quản lý dữ liệu nhân viên đa chiều, số hóa toàn bộ thủ tục kết hợp công nghệ AI. Mọi dữ liệu và thủ tục nhân sự đều được xử lý nhanh chóng. Mọi thay đổi trong vòng đời nhân viên đều được ghi nhận đầy đủ, minh bạch và dễ dàng truy xuất khi cần.

Tính năng nổi bật của QTS Thông Tin Nhân Sự
Quản lý hồ sơ nhân sự toàn diện: Lưu trữ đầy đủ thông tin cá nhân, hợp đồng, quá trình công tác, đào tạo, khen thưởng - kỷ luật theo từng nhân viên.
Hồ sơ điện tử tập trung, tra cứu nhanh chóng: Dễ dàng tìm kiếm, cập nhật và quản lý hồ sơ nhân sự theo từng phòng ban, chi nhánh hoặc toàn công ty.
Quản lý hợp đồng và quá trình làm việc: Theo dõi toàn bộ vòng đời nhân sự từ khi gia nhập đến khi nghỉ việc.
Phân quyền truy cập linh hoạt: Bảo mật thông tin nhân sự bằng cách phân quyền chi tiết theo vai trò (HR, quản lý, nhân viên...).
Cảnh báo và nhắc việc tự động: Nhắc nhở các mốc như gia hạn hợp đồng, thủ tục định kỳ, giúp HR chủ động trong các nghiệp vụ.
Tích hợp chặt chẽ với hệ sinh thái QTS: Kết nối QTS Chấm Công, Tính Lương, Tuyển Dụng, Đánh Giá, đồng bộ dữ liệu xuyên suốt giữa các phân hệ.
Lợi ích khi sử dụng QTS Thông Tin Nhân Sự
Tiết kiệm thời gian nhập liệu, tra cứu thông tin
Quản lý nhân sự đồng bộ, chuyên nghiệp
Nâng cao trải nghiệm nhân viên nhờ quy trình rõ ràng, minh bạch
Đảm bảo tuân thủ chính sách pháp luật về lao động
QTS Thông Tin Nhân Sự thuộc Bộ Giải Pháp Quản Trị Nhân Sự Toàn Diện QTS HRM`,
      features: `Quản lý hồ sơ nhân sự
Khai báo, cập nhật thông tin nhân viên
Lưu trữ và tra cứu thông tin nhân viên tập trung trên hệ thống.
Quản lý hợp đồng: Theo dõi toàn bộ hợp đồng lao động từ ký kết đến gia hạn và chấm dứt.
Quản lý thủ tục nhân sự: Ghi nhận và theo dõi các quyết định bổ nhiệm, miễn nhiệm, thuyên chuyển, nghỉ việc
Quản lý khen thưởng và kỷ luật
Ghi nhận thành tích và các quyết định khen thưởng nhân viên.
Lưu lại thông tin về vi phạm nội quy và các quyết định xử lý kỷ luật.
Quản lý phúc lợi
Khai báo và quản lý các chương trình phúc lợi
Đăng ký tham gia chương trình phúc lợi
Quy hoạch
Tạo và quản lý các đợt quy hoạch
Theo dõi lộ trình phát triển của nhân viên, quy hoạch nhân sự kế thừa.
Cấp phát đồng phục
Thiết lập danh mục đồng phục, số lượng cấp phát
Nhân viên đăng ký nhận đồng phục
Báo cáo thống kê
Báo cáo tổng quan tình hình nhân sự
Biểu đồ cơ cấu, số lượng, biến động nhân sự
Xem hồ sơ nhân viên dạng trực quan, đầy đủ thông tin theo quá trình công tác`,
      images: [],
    },
    {
      id: 16,
      name: 'Nhân viên',
      description: 'Thủ tục của nhân viên',
      icon: Briefcase,
      color: 'bg-purple-500',
      content: `QTS Nhân Viên hỗ trợ doanh nghiệp xây dựng kết nối hiệu quả giữa nhân viên và phòng hành chính – nhân sự. Đây là cổng thông tin nội bộ giúp mỗi nhân viên chủ động tra cứu, theo dõi và thực hiện các thủ tục liên quan đến công việc, lương thưởng, chấm công, nghỉ phép… một cách nhanh chóng, minh bạch và thuận tiện.

Tính năng nổi bật của QTS Nhân Viên
Cổng thông tin nhân sự cá nhân: Mỗi nhân viên có tài khoản riêng để cập nhật và theo dõi thông tin cá nhân, hợp đồng, lịch sử công tác.
Xem phiếu lương & lịch sử lương: Dễ dàng tra cứu phiếu lương theo tháng, xem chi tiết các khoản thu nhập, khấu trừ, đóng bảo hiểm.
Đăng ký nghỉ phép, đi muộn, làm thêm: Tạo đơn online gửi tới cấp quản lý phê duyệt, tiết kiệm thời gian cho cả nhân viên và bộ phận HR.
Xem dữ liệu chấm công theo thời gian thực: Tra cứu công ngày, giờ làm việc, bảng công chi tiết, công làm thêm.
Giao tiếp nội bộ tiện lợi: Gửi thông báo, nhắc nhở, văn bản từ HR đến toàn thể nhân viên một cách nhanh chóng.
Lợi ích khi sử dụng QTS Nhân Viên
Minh bạch thông tin, tăng sự tin tưởng và gắn bó của nhân viên với doanh nghiệp
Rút ngắn thời gian xử lý các thủ tục nội bộ
Nâng cao trải nghiệm nhân sự nhờ tự phục vụ thông minh (self service)
Giảm tải áp lực cho bộ phận HR nhờ quy trình tự động
QTS Nhân Viên thuộc Bộ Giải Pháp Quản Trị Nhân Sự Toàn Diện QTS HRM`,
      features: `Theo dõi hồ sơ cá nhân và tự cập nhật hồ sơ
Theo dõi, tự kiểm tra hồ sơ cá nhân mà nhân sự đã ghi nhận.
Yêu cầu cập nhật hồ sơ khi thông tin có thay đổi, bổ sung.
Lập/duyệt các loại đơn từ chấm công và xác nhận công hàng kỳ
Nhân viên thực hiện chấm công bằng FaceID, QR Code, GPS, Wifi
Nhân viên làm đơn xin nghỉ, đăng ký làm thêm, đi công tác khi có nhu cầu.
Quản lý kiểm tra, duyệt đơn cho nhân viên để chuyển nhân sự tính công.
Xác nhận lương, theo dõi thông tin lương, thuế hàng kỳ
Theo dõi, xác nhận phiếu lương hàng kỳ và tình hình công nợ với doanh nghiệp.
Tra cứu thuế TNCN tạm tính hàng kỳ và thông tin quyết toán thuế của năm.
Đề nghị tạm ứng, thanh toán, quyết toán
Nhân viên lập đề nghị tạm ứng, thanh toán, quyết toán phục vụ việc đi công tác, mua sắm hàng hóa cho công ty.
Quản lý kiểm tra, duyệt đề nghị cho nhân viên để chuyển bộ phận kế toán xử lý.
Thực hiện các thủ tục nhân sự khác liên quan
Nhân viên tự thực hiện các thủ tục nhân sự khác như: đăng ký đồng phục, đề nghị cấp phát tài sản,...`,
      images: [],
    },
    {
      id: 17,
      name: 'Mục tiêu',
      description: 'Quản lý mục tiêu',
      icon: Target,
      color: 'bg-red-500',
      content: `QTS Mục Tiêu là giải pháp số hóa các hoạt động quản trị mục tiêu trong doanh nghiệp, cung cấp công cụ triển khai hệ thống mục tiêu theo các phương pháp quản trị mục tiêu tiên tiến như MBO - KPI - BSC - OKR. QTS Mục Tiêu với giao diện thân thiện, giải pháp thông minh giúp giao mục tiêu, thực hiện và kiểm soát mục tiêu một cách nhanh chóng tức thời. Ban lãnh đạo doanh nghiệp dễ dàng nắm bắt tình hình thực hiện mục tiêu, giúp giảm bớt thời gian công sức trong việc giám sát, báo cáo mục tiêu qua các cấp phòng ban từ đó đưa ra các quyết định quản trị hiệu quả.
Phần mềm nhân sự QTS HRM - Hiệu quả nhất cho Doanh nghiệp trên 100 nhân sự`,
      features: `1. Tạo và phân bổ mục tiêu nhanh chóng dễ dàng
- Tạo mục tiêu dễ dàng theo các phương pháp quản trị mục tiêu MBO - KPI - BSC - OKR
- Phân cấp mục tiêu cho các bộ phận phòng ban linh hoạt theo cấp cha con hoặc theo các mục tiêu liên kết
- Hiển thị trực quan theo dạng view cây --> dễ dàng nắm bắt, theo dõi
- Theo dõi mục tiêu dưới dạng danh sách rõ ràng đầy đủ thông tin

2. Thực hiện và kiểm soát mục tiêu thông minh
- Cho phép chia nhỏ mục tiêu hoặc tạo công việc thực hiện mục tiêu
- Cập nhật tiến độ mục tiêu, cảnh báo mục tiêu sắp đến hạn hoặc mục tiêu có khả năng không đạt được

3. Báo cáo mục tiêu nhanh chóng tức thời
- Tổng hợp dữ liệu mục tiêu nhanh chóng giúp ban lãnh đạo dễ dàng nắm bắt tình hình thực hiện mục tiêu để đưa ra quyết định vận hành`,
      images: [],
    },
    {
      id: 18,
      name: 'Chấm công',
      description: 'Quản lý chấm công',
      icon: Clock,
      color: 'bg-orange-500',
      content: `QTS Chấm Công giúp doanh nghiệp tự động hóa toàn bộ quy trình chấm công trên một nền tảng duy nhất. Doanh nghiệp có thể tiết kiệm đến 50% thời gian xử lý thủ công, giảm thiểu sai sót và nâng cao hiệu suất làm việc của bộ phận nhân sự.

Tính năng nổi bật của QTS Chấm Công
Chấm công linh hoạt, đa phương thức: Chấm công vân tay, khuôn mặt, GPS, WiFi, QR Code phù hợp với mọi môi trường làm việc.
Kết nối máy chấm công dễ dàng: Tự động đồng bộ dữ liệu từ máy chấm công về phần mềm theo thời gian thực, không cần lấy dữ liệu thủ công.
Thiết lập ca làm việc đa dạng: Tạo ca cố định, xoay ca, ca theo giờ, theo dự án, đáp ứng linh hoạt nhu cầu vận hành.
Phê duyệt và xử lý công nhanh chóng: Tích hợp quy trình duyệt đơn nghỉ phép, xin đi muộn, về sớm, quên chấm công, làm thêm, tăng ca ngay trên phần mềm.
Báo cáo công trực quan: Cung cấp các báo cáo tổng hợp công theo ngày, tuần, tháng, phòng ban, dự án… giúp HR và quản lý dễ dàng theo dõi, xuất dữ liệu sang bảng lương.
Lợi ích khi sử dụng QTS Chấm Công
Giảm thao tác thủ công, tránh sai sót
Minh bạch thời gian làm việc, nâng cao tính kỷ luật và trách nhiệm
Tiết kiệm thời gian cho HR trong việc tổng hợp công lương
Hỗ trợ quản lý từ xa, phù hợp cả với mô hình hybrid, làm việc linh hoạt
Nâng cao trải nghiệm nhân viên, dễ dàng theo dõi giờ công và đơn từ qua app
QTS Chấm Công thuộc Bộ Giải Pháp Quản Trị Nhân Sự Toàn Diện QTS HRM`,
      features: `Đa dạng hình thức chấm công, đáp ứng nhu cầu chấm công linh hoạt tại các văn phòng, nhà máy, chi nhánh hoặc làm việc từ xa.
Tích hợp máy chấm công vân tay
Chấm công khuôn mặt FaceID
Chấm công định vị GPS
Chấm công bằng QR Code
Chấm công nhận diện Wifi nội bộ
Quản lý chấm công hộ nhân viên
Quản lý ca làm việc chặt chẽ, tự động xếp ca
Khai báo danh mục ca
Phân ca chi tiết
Bảng tổng hợp ca
Đồng bộ chấm công - tính lương chính xác, giảm thiểu sai sót
Quy định chấm công
Lập bảng chấm công chi tiết
Tổng hợp công và chuyển tính lương
Theo dõi dữ liệu chấm công
Quản lý đơn từ chi tiết, lưu trữ trên phần mềm, dễ dàng tra cứu
Thiết lập quy định nghỉ
Nộp đơn và duyệt đơn online
Bảng tổng hợp nghỉ phép
Bảng tổng hợp nghỉ bù
Kế hoạch nghỉ phép năm
Báo cáo chấm công giúp nhà quản trị nắm được tình hình thời gian làm việc toàn diện
Biểu đồ tổng quan về tình hình nghỉ, đi muộn/về sớm, làm thêm
Báo cáo chi tiết về thời gian làm việc`,
      images: [],
    },
    {
      id: 19,
      name: 'Tiền lương',
      description: 'Tính lương tự động',
      icon: DollarSign,
      color: 'bg-green-500',
      content: `QTS Tiền Lương giúp xây dựng bảng lương nhanh chóng, chính xác, phù hợp với nhiều loại hình trả lương theo thời gian, sản phẩm hoặc KPI. Dữ liệu được cập nhật tự động từ hệ thống chấm công, giúp giảm thao tác thủ công và đảm bảo tính nhất quán.

Tính năng nổi bật của QTS Tiền Lương
Tự động tính lương: Phần mềm liên thông dữ liệu từ QTS Chấm Công, QTS CRM, QTS Đánh Giá... để tự động tính lương theo quy định của doanh nghiệp.
Tùy chỉnh công thức tính lương linh hoạt: Cho phép thiết lập các công thức tính lương, phụ cấp, khấu trừ cho từng vị trí, bộ phận hoặc theo đặc thù ngành nghề.
Gửi phiếu lương tự động, bảo mật: Nhân viên nhận phiếu lương cá nhân qua ứng dụng QTS Nhân Viên với thông tin bảo mật.
Báo cáo chi phí lương và quỹ lương chi tiết: Cung cấp các báo cáo lương theo phòng ban, dự án, giúp nhà quản lý kiểm soát ngân sách hiệu quả.
Lợi ích khi sử dụng QTS Tiền Lương
Tính lương nhanh, đúng, đầy đủ, giảm tối đa sai sót
Tự động hóa quy trình lương, tiết kiệm thời gian, chi phí
Tăng minh bạch, bảo mật, nâng cao trải nghiệm nhân viên
Tuân thủ luật thuế, bảo hiểm, hạn chế rủi ro pháp lý
Dễ dàng mở rộng, phù hợp với mọi quy mô doanh nghiệp
QTS Tiền Lương thuộc Bộ Giải Pháp Quản Trị Nhân Sự Toàn Diện QTS HRM`,
      features: `Xây dựng chính sách lương
Thiết lập thành phần lương
Khai báo mẫu bảng lương
Tổng hợp dữ liệu tính lương
Tính lương theo bảng chấm công, doanh số, KPI, sản phẩm...
Tính lương chính xác
Thiết lập công thức tính lương tùy biến theo chính sách của doanh nghiệp
Lập bảng lương
Tạm ứng lương
Tổng hợp lương
Phân bổ lương
Trích các khoản bảo hiểm, thuế TNCN chính xác theo quy định của đơn vị và nhà nước.
Chi trả lương dễ dàng
Lập bảng chi trả
Tổng hợp chi trả
Trả nợ lương
Báo cáo thống kê giúp nhà quản trị nắm được tình hình quỹ lương
Biểu đồ tổng quan
Báo cáo chi tiết`,
      images: [],
    },
    {
      id: 20,
      name: 'BHXH',
      description: 'Kê khai BHXH',
      icon: Shield,
      color: 'bg-blue-500',
      content: `QTS là đơn vị được BHXH Việt Nam công nhận là tổ chức IVAN với nhiệm vụ cung cấp dịch vụ BHXH điện tử cho tổ chức và cá nhân. QTS Bảo hiểm xã hội cung cấp dịch vụ theo hướng dẫn tại các văn bản sau:
- Quyết định số 08/2015/QĐ-TTg về việc thí điểm giao dịch điện tử trong việc thực hiện các thủ tục BHXH, BHYT, BHTN
- Quyết định số 595/QĐ-BHXH và 505/QĐ-BHXH về quy trình thu BHXH, BHYT, BHTN
- Quyết định số 166/QĐ-BHXH về quy trình giải quyết chi chế độ BHXH, BHTN
- Quyết định số 896/QĐ-BHXH về danh mục dịch vụ công trực tuyến đối với các thủ tục hành chính thuộc thẩm quyền của Bảo hiểm xã hội Việt Nam
QTS Bảo hiểm xã hội đáp ứng đầy đủ các thủ tục điện tử giúp kê khai BHXH đúng quy định, kết nối hệ sinh thái quản trị nhân sự giúp tiết kiệm đến 80% thời gian nhập liệu thông tin hồ sơ.`,
      features: `1. Lập và nộp hồ sơ cho BHXH
- Cho phép lập hồ sơ khai báo theo các thủ tục mà cơ quan BHXH quy định
- Cho phép ký và nộp online hồ sơ cho BHXH
- Tự động cập nhật kết quả xử lý hồ sơ từ cơ quan BHXH
- Cho phép tra cứu quá trình xử lý hồ sơ của cơ quan BHXH
2. Theo dõi quá trình đóng BHXH của doanh nghiệp
- Cho phép xem số tiền đơn vị phải đóng hàng tháng
- Cho phép tra cứu kết quả đóng hàng tháng (C12-TS)
- Tự động đối chiếu chênh lệch số tiền đóng do đơn vị tính và số tiền đóng do BHXH thông báo
3. Theo dõi quá trình giải quyết chế độ của lao động
- Tự động cập nhật danh sách lao động được BHXH duyệt chi chế độ
- Cho phép theo dõi kết quả chi chế độ BHXH của lao động
4. Quản lý hồ sơ BHXH của lao động
- Tự động cập nhật thông tin lao động theo hồ sơ BHXH đã nộp
- Cho phép tra cứu thông tin hồ sơ BHXH của lao động
- Cho phép cập nhật thông tin lao động tham gia BHXH (Từ Thông tin nhân sự, BHXH Việt Nam)
5. Chữ ký số
- Cho phép ký số bằng chữ ký số USB TOKEN
- Cho phép ký số bằng chữ ký số từ xa: QTS eSign, VNPT Smart CA`,
      images: [],
    },
    {
      id: 21,
      name: 'Thuế TNCN',
      description: 'Kê khai thuế TNCN',
      icon: FileText,
      color: 'bg-red-500',
      content: `QTS Thuế TNCN – Phần mềm cấp chứng từ khấu trừ thuế TNCN và kê khai thuế TNCN điện tử
- Đáp ứng chứng từ khấu trừ điện tử theo đúng Nghị định 123/2020/NĐ-CP: Quy định về hóa đơn, chứng từ, Thông tư 78/2021/TT-BTC: Hướng dẫn thực hiện một số điều của Luật quản lý thuế ngày 13/06/2019, Nghị định 123/2020/NĐ-CP ngày 19/10/2020 quy định về Hóa đơn, chứng từ
- Cung cấp đầy đủ các hồ sơ, thủ tục thuế TNCN theo thông tư 80/2021/TT-BTC, thông tư 105/2020/TT-BTC như: Đăng ký mã số thuế, Đăng ký người phụ thuộc, Kê khai thuế, Quyết toán thuế
- Cung cấp các mẫu thủ tục phục vụ công tác thuế TNCN theo nhu cầu của doanh nghiệp: Giấy ủy quyền đăng ký mã số thuế, ủy quyền đăng ký người phụ thuộc, Thư xác nhận thu nhập, ...
- Kết nối đa dạng với các hệ thống phần mềm quản trị khác như: Thông tin nhân sự, Tiền lương, Chữ ký số điện tử, Dịch vụ kê khai thuế qua mạng, … để kế thừa thông tin nghiệp vụ thuế TNCN phát sinh, tự động lấy thông tin lập các tờ khai thuế giúp kế toán nâng cao năng suất làm việc.
- Tuân thủ quy định về thuế TNCN theo Luật Thuế TNCN 2007, Luật Quản lý thuế 2019, Nghị định 12/2015/NĐ-CP, Nghị định 65/2013/NĐ-CP.`,
      features: `I. Đáp ứng chứng từ điện tử khấu trừ thuế theo Nghị định 123 và Thông tư 78
- Thiết lập được mẫu chứng từ khấu trừ điện tử với đầy đủ thông tin mẫu số, ký hiệu được quy định tại Nghị định 123/2020/NĐ-CP và Quyết định 1510/QĐ-TCT
- Phát hành và gửi email chứng từ khấu trừ đến người nộp thuế
- Nộp bảng kê tình hình sử dụng chứng từ khấu trừ thuế TNCN
II. Điện tử các nghiệp vụ đăng ký, kê khai thuế TNCN
- Điện tử các nghiệp vụ Đăng ký MST, đăng ký NPT, kê khai thuế TNCN, Quyết toán thuế. Cụ thể:
1. Đăng ký mã số thuế
Đã đáp ứng cả nghiệp vụ đăng ký MST cá nhân cũng như thay đổi thông tin thuế trong trường hợp thông tin sai sót hoặc thay đổi theo Thông tư 105/2020/TT-BTC
2. Đăng ký NPT
Đáp ứng các nghiệp vụ: Báo tăng NPT trong trường hợp muốn thêm NPT; Báo giảm NPT trong trường hợp NPT không còn đủ điều kiện phụ thuộc hoặc muốn bớt NPT.
3. Kê khai thuế
- Lập và gửi tờ khai đáp ứng theo mẫu 05/KK-TNCN, 06-TNCN, 01/XSBHĐC ban hành kèm Thông tư 80/2021/TT-BTC
- Lập/nhập khẩu bảng thuế hoặc đồng bộ bảng thuế từ QTS Tiền lương
- Theo dõi kết quả và thông báo từ Cơ quan thuế
4. Quyết toán thuế
- Lập và gửi tờ khai đáp ứng theo mẫu 05/QTT-TNCN (Thông tư 80/2021/TT-BTC),
- Kết nối QTS Tiền lương: Tự động đồng bộ bảng quyết toán thuế để lập tờ khai
- Theo dõi kết quả và thông báo từ Cơ quan thuế
5. Thủ tục
- Lập và in/xuất khẩu thư xác nhận thu nhập (mẫu 20/ TXN-TNCN), ủy quyền đăng ký mã số thuế, ủy quyền đăng ký người phụ thuộc, ủy quyền quyết toán thuế (08/UQ-QTT-TNCN)
6. Báo cáo chi tiết, trực quan
- Tình hình đăng ký MST, NPT theo phòng ban
- Tình hình kê khai thuế theo phòng ban`,
      images: [],
    },
  ],
  office: [
    {
      id: 22,
      name: 'Bộ giải pháp QTS',
      description: 'Kiến tạo văn hóa làm việc số',
      icon: Settings,
      color: 'bg-blue-500',
      content: `QTS Văn phòng số – Xây dựng môi trường làm việc loại bỏ mọi giấy tờ, quy trình thủ công, giúp nâng cao năng suất nhân sự, tiết kiệm chi phí, kiến tạo văn hoá làm việc số, từ đó gia tăng hiệu quả cho mọi doanh nghiệp.`,
      features: `- QTS Công việc: Giao việc, cập nhật tiến độ dự án tức thời
- QTS Quy trình: Tự động hoá quy trình liên phòng ban
- QTS Wesign: Ký tài liệu nhanh chóng ở bất kỳ đâu
- QTS Mạng xã hội: Truyền thông kịp thời, nhất quán
- QTS Ghi chép: Lưu trữ tài liệu khoa học, an toàn
- QTS Phòng họp: Quản lý phòng họp dễ dàng
- QTS Tài sản: Kiểm kê, kiểm đếm tài sản tiện lợi, chính xác`,
      images: [],
    },
    {
      id: 23,
      name: 'Quản lý tập đoàn',
      description: 'Quản lý kế toán cho tập đoàn',
      icon: Building2,
      color: 'bg-purple-500',
      content: `Quản lý tập đoàn là ứng dụng quản lý dành cho các doanh nghiệp sử dụng QTS Kế toán có tổ chức hoạt động theo mô hình tập đoàn.`,
      features: `1. Quản lý dữ liệu
- Xác định dữ liệu của từng đơn vị trong tập đoàn sử dụng để tổng hợp dữ liệu lên các báo cáo toàn tập đoàn
- Tạo dữ liệu mới cho từng đơn vị một cách thuận tiện và nhanh chóng.
2. Quản lý danh mục
- Quản lý toàn bộ các danh mục dùng chung cho tập đoàn
- Quản lý hệ thống tài khoản phục vụ cho việc tổng hợp báo cáo tập đoàn, báo cáo hợp nhất
3. Quản lý phân quyền
- Quản lý phân quyền cho các đơn vị một cách thuận tiện và nhanh chóng.`,
      images: [],
    },
    {
      id: 24,
      name: 'Điều hành',
      description: 'Quản lý, điều hành',
      icon: TrendingUp,
      color: 'bg-teal-500',
      content: `QTS Điều hành là giải pháp quản trị tập trung dữ liệu, báo cáo toàn doanh nghiệp trên một nền tảng, cung cấp cái nhìn tổng quan về doanh nghiệp trêm cả 4 mảng: Điều hành, Nhân sự, Kinh doanh, Tài chính. QTS Điều hành với giao diện thân thiện, giải pháp thông minh giúp theo dõi và tạo các báo cáo quản trị doanh nghiêp một cách nhanh chóng tức thời, kết hợp dữ liệu báo cáo giữa các mảng giúp ban lãnh đạo có cái nhìn tổng quan, đa chiều, nắm bắt nhanh chóng tình hình doanh nghiệp từ đó đưa ra các quyết định quản trị hiệu quả và lập kế hoạch phát triển cho tương lai`,
      features: `1. Tổng hợp báo cáo từ các ứng dụng sẵn có:
- Quản trị hệ thống: Dữ liệu các báo cáo về hệ thống, người dùng giúp dễ dàng nắm bắt thông tin tình hình sử dụng, tình hình số hóa trong doanh nghiệp
- Quản trị điều hành: Báo cáo tổng hợp từ các ứng dụng Công việc, Quy trình, WeSign,… giúp kiểm soát được hoạt động, công việc của các bộ phận, phòng ban
- Quản trị nhân sự: Báo cáo tổng hợp từ các ứng dụng Tiền lương, Chấm công, Thông tin nhân sự, Tuyền dụng,.. giúp nắm bắt nhanh tình hình nguồn lực, nhân sự trong doanh nghiệp
- Quản trị kinh doanh: Dữ liệu tổng hợp từ các báo cáo trên ứng dụng CRM từ đó kiểm soát tình hình doanh số, doanh thu, khách hàng đang có
- Quản trị tài chính: Báo cáo tổng hợp dữ liệu từ ứng dụng Kế toán giúp kiểm soát dòng tiền, tình hình tài chính, trong doanh nghiệp
2. Kết hợp dữ liệu và tạo các báo cáo đa chiều:
- Kết hợp dữ liệu giữa các mảng, tạo các báo cáo, mô hình thể hiện đa chiều tình hình doanh nghiệp`,
      images: [],
    },
    {
      id: 25,
      name: 'Tài liệu điện tử',
      description: 'Hợp đồng điện tử',
      icon: FileText,
      color: 'bg-yellow-500',
      content: `Nền tảng ký tài liệu số QTS WeSign - giải pháp hỗ trợ doanh nghiệp ký và quản lý hợp đồng điện tử từ xa 24/7, cho phép thực hiện toàn bộ quy trình từ khởi tạo, xác định các vai trò (có thể theo nhiều cấp phê duyệt) và vị trí ký, ký kết và lưu trữ, quản lý hợp đồng, văn bản, tài liệu trên cùng một nền tảng số. Doanh nghiệp dễ dàng thực hiện ký kết các hợp đồng đơn lẻ hay ký không giới hạn số lượng hợp đồng cùng lúc chỉ trong vài phút. QTS WeSign có thể áp dụng với mọi mô hình doanh nghiệp, mọi loại hợp đồng, tài liệu, chứng nhận điện tử. Với việc chuyển đổi từ phương thức ký truyền thống sang ký hợp đồng điện tử mọi lúc, mọi nơi nhờ QTS WeSign, doanh nghiệp có thể giảm tới 85% chi phí, thời gian ký kết nhờ những lợi ích sau:

Ký kết không giấy tờ - Không lo gián đoạn: Giải pháp hỗ trợ tạo ra các hợp đồng điện tử có giá trị pháp lý trong thời gian ngắn nhất, phù hợp với mọi công nghệ ký số hiện đại. Doanh nghiệp có thể ký kết bằng cách sử dụng chữ ký số USB Token, chữ ký số trên nền tảng đám mây (Cloud) hay ký bằng ảnh (áp dụng cho các tài liệu nội bộ hoặc theo nhu cầu). Các chi phí in ấn, chuyển phát cũng như lưu trữ hợp đồng đều từ đó được tối giảm, loại trừ rủi ro thất lạc, tránh làm trì trệ việc ký kết.
Tự động hóa - Đơn giản hóa toàn bộ quy trình: Doanh nghiệp và đối tác có thể dễ dàng tùy chỉnh luồng ký, trao đổi thông tin liên quan đến hợp đồng trực tiếp, phê duyệt trên nhiều cấp/đồng cấp trực tuyến trên máy tính, máy tính bảng hoặc điện thoại thông minh. Đặc biệt, quy trình ký kết được thông báo tự động tới người tham gia ký mà không cần có tài khoản trên hệ thống, tránh chậm trễ, quên sót. Ngoài ra, tất cả các hợp đồng được lưu lại trên nền tảng số, tạo sự tiện lợi trong quản lý và tìm kiếm.
Bảo đảm giá trị pháp lý và bảo mật tối đa: Giải pháp QTS WeSign xây dựng trên nền tảng nghiên cứu đầy đủ các Luật, Nghị định và Quy định liên quan như Luật giao dịch điện tử số 51/2005/QH11, Nghị đinh 52/2013/NĐ-CP về thi hành Luật giao dịch điện tử về chữ ký số và dịch vụ chứng thực về chữ ký số, Luật lao động số 45/2019/QH14,… Bên cạnh đó, hệ thống áp dụng các biện pháp bảo mật, chống tấn công và thay đổi, chối bỏ, đảm bảo tính toàn vẹn của dữ liệu, tài liêụ điện tử. Do đó, doanh nghiệp hoàn toàn yên tâm khi thực hiện quy trình ký hay lưu trữ quản lý hợp đồng trên QTS WeSign.`,
      features: `Tải một hoặc nhiều tài liệu một lúc với định dạng khác nhau (Word, Excel, PDF,…), cho phép kết nối với các ứng dụng lưu trữ online như Google Drive, OneDrive, Dropbox,…
Khởi tạo luồng ký, quy định đối tượng, xác định thứ tự, vị trí và thời hạn ký chỉ trong vài click chuột.
Gửi tài liệu ký qua email, SMS, nhắc nhở tự động cho một hoặc nhiều bên ký và tức thời thông báo khi các bên đã hoàn thành kí kết.
Cơ chế bảo mật linh hoạt, cho phép người dùng có thể cài đặt mật khẩu cho tài liệu hoặc thực hiện xác thực người kí chặt chẽ bằng mã OTP.
Ký từ xa bằng nhiều hình thức như ký ảnh, ký tay, ký số bằng USB Token, HSM,… ngay trên điện thoại và ký hàng loạt không giới hạn tài liệu trong một lượt ký.
Quản lý tài liệu tập trung, dễ dàng phân loại, đối chiếu, tra cứu nhật ký thao tác của các bên ký và lịch sử phiên bản hợp đồng đã ký kết.
Thiết lập tài liệu mẫu, quy trình chuẩn với các vai trò ký và nhận, trường thông tin đã được tạo sẵn để áp dụng nhanh chóng cho các luồng ký kết sau.
Báo cáo trực quan về tình trạng tài liệu đang chờ ký/đã hoàn thành, kết quả thực hiện, thời gian ký kết trung bình ngay trên máy tính, điện thoại.
Phân quyền xem, ký, tải tài liệu... theo từng bộ phận, phòng ban, tránh rò rỉ dữ liệu nội bộ.
Tích hợp với ứng dụng CRM, HRM thuộc hệ sinh thái số của QTS, liên thông dữ liệu và tự động gợi ý thông tin của người ký, giúp cho việc tạo luồng kí kết nhanh chóng và hoàn thiện giải pháp quản trị kép kín dành cho doanh nghiệp.`,
      images: [],
    },
    {
      id: 26,
      name: 'Ghi chép',
      description: 'Lưu trữ tài liệu',
      icon: FileText,
      color: 'bg-orange-500',
      content: `Hơn 65% các doanh nghiệp hiện nay đang lãng phí nguồn tài sản tri thức của mình do thất thoát giấy tờ lưu trữ, khó tra cứu, khó chia sẻ. QTS Ghi chép là giải pháp tốt nhất giúp doanh nghiệp giải quyết khó khăn trên bằng công nghệ điện toán đám mây. Mọi tài liệu được lưu trữ tập trung giúp nhân viên dễ dàng tra cứu mọi lúc, mọi nơi và trao đổi nhanh chóng.`,
      features: `1. Ghi chép và lưu trữ tài liệu tập trung, an toàn 
- Cho phép soạn thảo online mọi lúc, mọi nơi giúp nhanh chóng ghi chép lại biên bản các cuộc họp, quy trình quy định.
- Dễ dàng đính kèm file đã soạn sẵn ở nhiều định dạng khác nhau: Word, Excel, PDF, ...
- Lưu trữ tất cả loại tài liệu tập trung, an toàn với hệ thống bảo mật tiên tiến.
- Chia sẻ tài liệu nhanh chóng, an toàn với đồng nghiệp.
2. Dễ dàng tra cứu tài liệu mọi lúc, mọi nơi chỉ trong 5 giây
- Sử dụng từ khóa để tìm kiếm tài liệu bạn cần.
- Cấu trúc kho tài liệu được phân chia rõ ràng, dễ dàng tra cứu.
- Truy cập mọi lúc, mọi nơi trên tất cả thiết bị.
- Linh hoạt phân quyền truy cập, sửa, xóa theo từng phòng ban.
3. Cộng tác nhanh chóng với đồng nghiệp
- Chia sẻ tài liệu nhanh chóng với đồng nghiệp.
- Thảo luận, trao đổi trực tiếp trên tài liệu.
- Thông báo tức thời khi tài liệu được cập nhật giúp nhân viên luôn sử dụng tài liệu mới nhất.`,
      images: [],
    },
    {
      id: 27,
      name: 'Văn thư',
      description: 'Quản lý văn bản',
      icon: FileText,
      color: 'bg-orange-400',
      content: `QTS Văn thư là giải pháp giúp ghi nhận, luân chuyển, xử lý, lưu trữ toàn bộ văn bản đến, văn bản đi phát sinh trong doanh nghiệp. Doanh nghiệp sẽ tiết kiệm một khoản chi phí khổng lồ cho in ấn và lưu trữ, không còn nỗi lo thất thoát văn bản, đồng thời có thể theo dõi tình trạng xử lý văn bản mọi lúc, mọi nơi, và tra cứu văn bản một cách nhanh chóng, thuận tiện.`,
      features: `1. Đăng ký văn bản đến, xử lý văn bản đến một cách nhanh chóng, dễ dàng:
- Ghi nhận và vào sổ văn bản đến
- Luân chuyển văn bản đến tới bộ phận, cá nhân xử lý
- Phối hợp với các bộ phận, cá nhân để xử lý văn bản
- Xin ý kiến chỉ đạo xử lý của lãnh đạo
2. Đăng ký văn bản đi nhanh chóng, dễ dàng
- Ghi nhận và đăng ký văn bản đi
- Dễ dàng quản lý số văn bản đi bằng bộ đánh số đi tự động
3. Báo cáo về tình hình xử lý văn bản tức thời
- Xem nhanh những văn bản mình cần xử lý
- Xem được tình hình xử lý văn bản mọi lúc, mọi nơi
- Xem báo cáo về tình hình xử lý văn bản của công ty, phòng ban`,
      images: [],
    },
    {
      id: 28,
      name: 'Phòng họp',
      description: 'Đặt, quản lý phòng họp',
      icon: Calendar,
      color: 'bg-indigo-500',
      content: `Doanh nghiệp thường xuyên gặp phải tình trạng không thể tự đặt phòng, nhân viên hành chính loay hoay trong việc tổng hợp và sắp xếp lịch, các cuộc họp thường xuyên bị ngắt quãng vì nhân viên vô nhầm phòng khiến chất lượng công việc bị giảm. QTS Phòng họp là giải pháp tốt nhất giúp doanh nghiệp của bạn giải quyết triệt để các vấn đề này. `,
      features: `1. Nhanh chóng và dễ dàng tìm phòng theo đúng yêu cầu: Địa điểm, thời gian, chức năng…

2. Dễ dàng tự đặt phòng chỉ với vài thao tác đơn giản: Chọn phòng, thời gian, mô tả và thành viên tham gia

3. Tự động gửi email thông báo và cập nhật vào lịch cá nhân thành viên tham gia vào cuộc họp`,
      images: [],
    },
    {
      id: 29,
      name: 'Kho phim',
      description: 'Kho phim doanh nghiệp',
      icon: Video,
      color: 'bg-purple-600',
      content: `"Làm thế nào giúp Doanh nghiệp lưu trữ tốt hình phim nội bộ?" Đây là câu hỏi được nhiều doanh nghiệp quan tâm để lưu trữ tài sản vô hình của công ty. Những tư liệu như: phim về hoạt động phong trào giao lưu văn hóa, các chương trình sinh hoạt nội bộ, các buổi chia sẻ kinh nghiệm, các thành tích Công ty đạt được là những tài sản vô cùng quý giá góp phần xây dựng văn hoá công ty. QTS Kho phim sẽ giúp bạn giải quyết trong việc quản trị tư liệu phim phim một cách hiệu quả nhất.`,
      features: `1. Tạo lập các album phim, chọn phim bìa đại diện, tải và cập nhật phim,…
2. Đưa ra các ý kiến, bình luận trực tiếp ngay trên giao diện phim đang xem.
3. Tra cứu nhanh album phim tại màn hình danh sách thư viện phim và tiến hành download phim cần tìm.
4. Tải phim mọi lúc, mọi nơi thông qua kết nối internet để đăng nhập vào hệ thống các kho lưu trữ.`,
      images: [],
    },
    {
      id: 30,
      name: 'Kho ảnh',
      description: 'Kho ảnh doanh nghiệp',
      icon: Image,
      color: 'bg-green-600',
      content: `“Làm thế nào giúp Doanh nghiệp lưu trữ tốt hình ảnh nội bộ?" Đây là câu hỏi được nhiều doanh nghiệp quan tâm để lưu trữ tài sản vô hình của công ty. Những tư liệu như ảnh về hoạt động phong trào giao lưu văn hóa, các chương trình sinh hoạt nội bộ, các buổi chia sẻ kinh nghiệm, các thành tích Công ty đạt được là những tài sản vô cùng quý giá góp phần xây dựng văn hoá công ty. QTS Kho ảnh sẽ giúp bạn giải quyết trong việc quản trị tư liệu phim ảnh một cách hiệu quả nhất.`,
      features: `1. Tạo lập các album ảnh, chọn ảnh bìa đại diện, tải và cập nhật ảnh,…
2. Đưa ra các ý kiến, bình luận trực tiếp ngay trên giao diện ảnh đang xem.  
3. Tra cứu nhanh album ảnh tại màn hình danh sách thư viện ảnh và tiến hành download ảnh cần tìm.
4. Tải ảnh mọi lúc, mọi nơi thông qua kết nối internet để đăng nhập vào hệ thống các kho lưu trữ.`,
      images: [],
    },
    {
      id: 31,
      name: 'QTS ShortLink',
      description: 'QTS Shortlink dịch vụ rút gọn link',
      icon: Link,
      color: 'bg-green-500',
      content: `QTS Shortlink - Ứng dụng rút gọn link
Trong thời đại bùng nổ thông tin như hiện nay, những đường dẫn quá dài khiến cho các văn bản trở nên mất thẩm mỹ. QTS SHORTLINK ra đời nhằm đơn giản hóa URL và là công cụ hỗ trợ chứa thông tin tuyệt vời. Giao diện đẹp, dễ sử dụng trên mọi thiết bị đem lại trải nghiệm tốt cho người dùng giúp liên kết dễ nhớ hơn, tăng tính thẩm mỹ và tăng khả năng truy cập trở lại`,
      features: `Tính năng của QTS ShortLink
Rút gọn link
Tạo link rút gọn từ URL gốc với tên miền cố định
Sao chép link rút gọn
Kiểm soát được lượng truy cập vào đường link một cách chính xác
Chia sẻ QR code
Tạo mã QR tương ứng với mỗi link rút gọn
Xuất link dưới dạng ảnh để chia sẻ một cách dễ dàng`,
      images: [],
    },
    {
      id: 32,
      name: 'Công việc',
      description: 'Quản lý công việc',
      icon: CheckSquare,
      color: 'bg-teal-500',
      content: `QTS Công việc là giải pháp giúp quản lý công việc của cá nhân, phòng ban và dự án hiệu quả bằng các phương pháp hiện đại như Kanban, Gantt, Eisenhower. Giao diện đẹp, dễ sử dụng trên mọi thiết bị đem lại trải nghiệm tốt cho nhân viên trong doanh nghiệp giúp tăng cường việc trao đổi trong đội nhóm và nắm bắt tiến độ tức thời, tiết kiệm 80% thời gian họp, báo cáo, kiểm tra hàng ngày.`,
      features: `1. Trợ lý đắc lực đồng hành cùng lãnh đạo
- Chủ động giao việc cho từng nhân viên trên mọi thiết bị.
- Ủy quyền cho trợ lý giao việc và theo dõi các công việc của cấp dưới.
- Phù hợp với nhiều phong cách quản lý: nội bộ dự án, liên kết các dự án khác nhau, liên kết nhiều cấp quản lý (công ty - phòng ban - đội nhóm).
- Theo dõi, nắm bắt tiến độ dự án tức thời bằng nhiều phương pháp Gantt, Kanban, Eisenhower.
- Dễ dàng trao đổi với nhân viên cấp dưới trên một giao diện tập trung.
- Review, phê duyệt kết quả làm việc của nhân viên.
- Xem báo cáo, phân tích năng suất làm việc của nhân viên.
- Quản lý dễ dàng với hệ thống báo cáo động, hình ảnh trực quan.
2. Nhân viên chủ động lập kế hoạch, kiểm soát và hoàn thành công việc
- Nhận việc từ cấp trên một cách nhất quán.
- Dễ dàng lập kế hoạch công việc cá nhân một cách hệ thống.
- Báo cáo, cập nhật, kiểm tra kết quả công việc nhanh chóng, mọi lúc mọi nơi.
- Kết nối, trao đổi với đồng nghiệp ngay trên dự án.
- Sắp xếp ưu tiên công việc hợp lý và đo đếm năng suất công việc với công cụ quản lý thông minh.
- Tự kiểm soát được năng suất của mình.`,
      images: [],
    },
    {
      id: 33,
      name: 'Quy trình',
      description: 'Quản lý quy trình',
      icon: Repeat,
      color: 'bg-blue-500',
      content: `QTS Quy trình là giải pháp số hóa các hoạt động vận hành trong doanh nghiệp bằng hệ thống quy trình tự động, quản lý tập trung trên 1 màn hình, xem xét và phê duyệt mọi lúc mọi nơi trên cả mobile. Với giao diện thân thiện và giải pháp thông minh, QTS Quy trình không chỉ giúp doanh nghiệp loại bỏ gánh nặng vận hành mà còn giúp tối ưu nguồn lực, nâng cao năng suất và trải nghiệm nhân viên.`,
      features: `1. Thực thi quy trình dễ dàng giúp tối ưu năng suất cho cán bộ nhân viên
- Dễ dàng khởi tạo quy trình theo biểu mẫu đã được thiết lập
- Quy trình được xử lý tự động theo thiết lập sẵn, đáp ứng đầy đủ cả quy trình tuần tự, rẽ nhánh theo điều kiện và song song
- Tức thời theo dõi các yêu cầu công việc/yêu cầu phê duyệt được gửi đến mình, thực hiện dễ dàng mọi lúc mọi nơi trên đa dạng thiết bị
- Những người tham gia dễ dàng theo dõi tiến trình và kết quả thực hiện, trao đổi và tương tác tập trung trên 1 màn hình
- Kết nối với các phần mềm khác trong bộ ứng dụng QTS như HRM, Kế toán, Wesign, Công việc... để hoàn thiện cả quy trình công việc
2. Trợ thủ đắc lực giúp lãnh đạo nắm bắt hiệu quả hoạt động của doanh nghiệp
- Quy trình thiết lập sẵn đảm bảo việc thực thi được diễn ra chuẩn chỉnh theo quy định
- Số liệu thống kê báo cáo giúp lãnh đạo xem xét được tình hình hoạt động, từ đó đưa ra quyết định điều hành kịp thời
- Tinh giảm thủ tục hành chính giúp tối ưu nguồn lực và chi phí cho doanh nghiệp
- Nâng tầm trải nghiệm nhân viên giúp tăng mức độ gắn bó, giảm thiểu tối đa chi phí do biến động nhân sự`,
      images: [],
    },
    {
      id: 34,
      name: 'Tài sản',
      description: 'Quản lý tài sản',
      icon: Package,
      color: 'bg-green-500',
      content: `QTS Tài sản là phần mềm quản lý tài sản công cụ dụng cụ hỗ trợ đắc lực cho công tác quản trị, điều hành và quản lý tài sản ở tất cả các bộ phận. Đáp ứng đầy đủ các nghiệp vụ với nhiều tính năng, tiện ích thông minh, ưu việt. Sử dụng mọi thiết thị, dễ dàng kết nối với các phần mềm quản trị khác đảm bảo việc triển khai số hóa đồng bộ công tác quản lý điều hành tại doanh nghiệp.`,
      features: `1. Chủ doanh nghiệp
- Tức thời nắm bắt được số lượng, tình hình sử dụng của từng bộ phận, từng chi nhánh, cả công ty để ra quyết định điều chuyển hoặc mua sắm hợp lý
- Dễ dàng lập kế hoạch đầu tư, mua sắm tài sản dựa trên định mức tài sản cho từng vị trí công việc và kế hoạch nhân sự. Chủ động lịch sửa chữa, bảo dưỡng phù hợp với đặc thù của từng loại tài sản
- Công khai, minh bạch hóa tình trạng sử dụng tài sản của từng bộ phận, giúp nâng cao ý thức trách nhiệm bảo quản tài sản, giảm thiểu mất mát, hư hỏng tại nơi sử dụng

2. Cán bộ quản lý tài sản
- Toàn bộ yêu cầu: cấp phát, thu hồi, báo hỏng, báo mất được tiếp nhận và xử lý tập trung trên phần mềm. Từ đó, giảm thiểu tối đa tình trạng chậm trễ, nhầm lẫn, bỏ sót yêu cầu
- Thông tin tài sản được lưu trữ tập trung trên 1 hệ thống duy nhất và dễ dàng tra cứ, truy xuất và cập nhật tức thời trên tất cả thiết bị
- Nắm bắt tức thời tình trạng tài sản để sửa chữa, nâng cấp kịp thời. Lịch bảo dưỡng, bảo trì được gợi ý và nhắc lịch thông minh, đảm bảo bảo trì, bảo dưỡng kịp thời yêu cầu kỹ thuật của từng tài sản
- Tích hợp quét QR code ngay trên Mobile và tự động tổng hợp số liệu giúp ctiết kiệm đến 80% thời gian Kiểm kê/kiểm đếm`,
      images: [],
    },
    {
      id: 35,
      name: 'Mạng xã hội',
      description: 'Truyền thông nội bộ',
      icon: Globe,
      color: 'bg-purple-500',
      content: `Doanh nghiệp của bạn cần một giải pháp tích hợp để: truyền tải thông điệp, gắn kết nhân viên, công nhận những tập thể, cá nhân xuất sắc, xây dựng văn hóa doanh nghiệp, chia sẻ tri thức cho nhau. QTS Mạng xã hội doanh nghiệp sẽ cung cấp giải pháp giúp doanh nghiệp của bạn thúc đẩy công tác truyền thông nội bộ nhanh chóng.`,
      features: `1. Lãnh đạo truyền thông tức thời, nhất quán
- Truyền tải thông điệp, chủ trương, chính sách từ ban lãnh đạo một cách nhất quán.
- Nhanh chóng gửi thông báo quan trọng từ ban lãnh đạo.
2. Tạo động lực thúc đẩy, phát triển con người
- Truyền thông, chia sẻ những hoạt động giao lưu văn nghệ, thể thao.
- Nhân viên cùng nhau chia sẻ, trao đổi thông tin, kiến thức cho nhau.
- Tuyên dương những cá nhân, tập thể xuất sắc.
3. Truyền tải văn hóa doanh nghiệp đến từng cá nhân
- Lưu trữ tin tức, thông tin truyền thông một cách khoa học.
- Chủ động chia sẻ, chúc mừng với đồng nghiệp.
- Tầm nhìn, sứ mệnh, giá trị cốt lõi của công ty luôn được thể hiện rõ ràng, nhất quán.`,
      images: [],
    },
    {
      id: 36,
      name: 'Danh bạ',
      description: 'Danh bạ nhân viên',
      icon: Globe,
      color: 'bg-purple-500',
      content: `Bạn mất thời gian để tìm kiếm thông tin liên hệ đồng nghiệp trong công ty dẫn đến tiến độ công việc bị chậm? QTS Danh bạ sẽ giúp bạn giải quyết vấn đề đó chỉ trong tích tắc mà không hề tốn bất kỳ một đồng nào.`,
      features: `1. Tìm kiếm theo nhiều tiêu chí: vị trí công việc, bộ phận, tên, email, số điện thoại...

2. Xem lại liên hệ mới tìm gần đây.

3. Đánh dấu liên hệ yêu thích.

4. Tạo nhóm liên hệ bằng cách gắn nhãn.

5. Xuất khẩu, in danh sách liên hệ.

6. Lưu danh bạ vào điện thoại.`,
      images: [],
    },
    {
      id: 37,
      name: 'Chat',
      description: 'Giải pháp giao tiếp tập trung',
      icon: Globe,
      color: 'bg-purple-500',
      content: `Giúp các cá nhân & đội nhóm trong doanh nghiệp giao tiếp, chia sẻ thông tin nhanh chóng và dễ dàng, thay thế cho các công cụ chat mạng xã hội (Skype/Messenger/Zalo).

Phát triển nhiều tính năng thông minh, liên kết với các ứng dụng trong bộ giải pháp quản trị hợp nhất QTS giúp người dùng xử lý công việc nhanh chóng và xuyên suốt.

Tự chủ về công nghệ chat để phát triển tính năng một cách chuyên sâu, không phụ thuộc vào các nền tảng tích hợp bên thứ 3 như phần mềm hiện nay.`,
      features: `1. Xử lý công việc tập trung trên QTS Chat
Tạo nhanh dữ liệu và nhận thông báo tức thì từ các ứng dụng khác để quản lý hiệu quả và cập nhật kịp thời.
VD: Khi nội dung trò chuyện xuất hiện thời gian, ví dụ "9h họp nhé", QTS Chat gợi ý ra thông tin phòng họp trống để đặt phòng họp. Ngoài ra người dùng có thể dễ dàng chuyển đổi nội dung tin nhắn thành công việc trong QTS Công việc để dễ dàng theo dõi và không bỏ sót công việc."
2. Gợi ý thông minh theo ngữ cảnh: Cung cấp thông tin liên hệ, đơn nghỉ, phê duyệt, và tài liệu ký,... trực tiếp trong hội thoại, tăng tốc xử lý công việc
VD: Khi nhân viên gửi tin nhắn thông báo về đơn nghỉ phép, phê duyệt quy trình, QTS Chat sẽ tự động tìm các nội dung cần phê duyệt, giúp quản lý dễ dàng theo dõi và xử lý công việc.
3. Ứng dụng AI nâng cao năng suất: Trợ lý AVA giúp tìm kiếm thông tin nhanh khi trao đổi, hỗ trợ tiếp cận tri thức và chia sẻ dễ dàng.
VD: Trợ lý AVA được tích hợp vào tất cả các cuộc hội thoại, giúp người dùng có thể dễ dàng tra cứu các thông tin ngay trong cuộc hội thoại. Ví dụ như giải nghĩa quy định pháp luật, cách thực hiện một công việc,...
4. Thảo luận theo chủ đề: Thảo luận tập trung theo từng chủ đề trong nhóm, giữ hội thoại rõ ràng và liền mạch.`,
      images: [],
    },
    {
      id: 38,
      name: 'QTS AI',
      description: 'Nền tảng AI tập trung',
      icon: Globe,
      color: 'bg-purple-500',
      content: `QTS OneAI
QTS OneAI là nền tảng tập trung các mô hình AI hiện đại trên cùng 1 giao diện, giúp người dùng dễ dàng khai thác sức mạnh từ nhiều công nghệ AI tiên tiến như GPT, Gemini, Grok, Claude, DeepSeek...

Nền tảng giúp người dùng tương tác dễ dàng với AI để tìm kiếm thông tin, hỏi đáp, nghiên cứu, xử lý tài liệu, tóm tắt thông tin, sáng tạo nội dung và giải quyết nhanh chóng các tác vụ hằng ngày khác, tiết kiệm đến 80% thời gian và công sức của bạn.

Với thiết kế hướng người dùng, đáp ứng nhiều tiện ích nâng cao và hỗ trợ đa nền tảng (web/mobile), OneAI mang lại trải nghiệm thuận tiện nhất cho người dùng cá nhân, doanh nghiệp và các đội nhóm, tổ chức.`,
      features: `1. Tương tác với AI để hỗ trợ công việc và tối ưu năng suất:
Trò chuyện với nhiều mô hình AI
So sánh kết quả giữa nhiều mô hình AI khác nhau
Tìm kiếm thông tin, Suy luận, Nghiên cứu sâu
Sử dụng bộ công cụ được thiết kế sẵn để thực hiện công việc:
Sáng tạo nội dung
Dịch thuật
Tóm tắt
Phân tích tài liệu
Soạn email
Lập kế hoạch
Lập báo cáo
Hỗ trợ thiết kế
Trợ lý Excel
Tạo ảnh
Lưu trữ và quản lý lịch sử trò chuyện
Chia sẻ cuộc trò chuyện
Đánh dấu/Ghi chú thông tin
Tương tác nhóm (Chia sẻ, Bình luận)
Thư viện Prompt mẫu mang đi
Tạo và quản lý Prompt cá nhân
2. Quản trị AI hiệu quả dành cho doanh nghiệp, tổ chức:
Phân quyền truy cập cho thành viên với các định mức tài nguyên khác nhau
Theo dõi nhật ký hoạt động
Xem số liệu thống kê báo cáo để đánh giá hiệu ứng dụng AI
3. Tích hợp mở rộng giúp nâng cao giá trị:
Tích hợp với trình duyệt
Cung cấp API tích hợp bên thứ 3 (Gmail, Calendar, CRM, ERP…)
4. Đáp ứng phiên bản Mobile
Truy cập và tương tác với AI mọi lúc mọi nơi ngay khi có nhu cầu`,
      images: [],
    },
  ],
};