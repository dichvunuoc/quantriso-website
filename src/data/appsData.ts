import { BarChart3, Calculator, FileText, GraduationCap, Lightbulb, Users, ShoppingCart, User, Shield, Settings, Video, Image, Book, Bell } from "lucide-react";

export interface BenefitItem {
  title: string;
  description: string;
  iconName?: string;
}

export interface UseCaseItem {
  title: string;
  description: string;
  step?: string;
}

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
  buyLink?: string;
  trialLink?: string;
  benefits?: BenefitItem[];
  useCases?: UseCaseItem[];
}


export const MINI_APPS: Record<string, MiniApp[]> = {
  localGovernment: [
    {
      id: 1,
      name: 'Phản ánh hiện trường',
      description:
        'Cho phép người dân gửi hình ảnh, video về các vấn đề bất cập trong đời sống (môi trường, hạ tầng, trật tự...) trực tiếp đến cơ quan chức năng.',
      icon: Image,
      color: 'bg-blue-500',
      content:
        'Người dân thấy một nắp cống bị vỡ gây nguy hiểm, liền mở app, chụp ảnh, ghi chú địa chỉ và gửi đi. Phản ánh này sẽ được chuyển đến công ty quản lý hạ tầng đô thị để xử lý.',
      features: `
        1. Chụp ảnh/ghi video trực tiếp trong ứng dụng kèm ghi nhận tọa độ GPS và dấu thời gian.
        2. Gắn thẻ phân loại (môi trường, hạ tầng, giao thông, an ninh...) và ưu tiên xử lý theo mức độ khẩn cấp.
        3. Cho phép đính kèm nhiều file trong một phản ánh và quản lý từng mục riêng biệt.
        4. Theo dõi trạng thái xử lý (đã nhận, đang xử lý, đã hoàn thành) với lịch sử thay đổi trạng thái.
        5. Hệ thống thông báo đẩy (push) cập nhật tiến độ cho người phản ánh và cán bộ phụ trách.
        6. Tính năng bình luận và bổ sung thông tin sau khi đã gửi phản ánh.
        7. Cho phép đánh giá mức độ hài lòng sau khi sự việc được xử lý.
      `,
      images: [],
    },
    {
      id: 2,
      name: 'Dịch vụ công trực tuyến',
      description:
        'Tích hợp Cổng Dịch vụ công, giúp người dân nộp hồ sơ, theo dõi tiến độ và nhận kết quả các thủ tục hành chính ngay trên điện thoại.',
      icon: FileText,
      color: 'bg-green-500',
      content:
        'Một cặp vợ chồng muốn làm giấy khai sinh cho con, họ mở app, chọn thủ tục "Đăng ký khai sinh", điền thông tin, tải lên ảnh chụp giấy khai sinh và gửi hồ sơ đi mà không cần phải lên UBND phường.',
      features: `
        1. Danh mục thủ tục có thể nộp trực tuyến với hướng dẫn từng bước và checklist giấy tờ cần thiết.
        2. Điền form trực tiếp trên điện thoại, upload tài liệu (ảnh, PDF) và ký số/điện tử khi cần.
        3. Theo dõi tiến độ xử lý hồ sơ thời gian thực với thông báo trạng thái và lịch hẹn.
        4. Hệ thống nhắc nộp bổ sung hồ sơ, lịch lấy kết quả và tích hợp thanh toán lệ phí trực tuyến.
        5. Lưu trữ lịch sử hồ sơ cá nhân, cho phép tải về hoặc chia sẻ kết quả điện tử.
        6. Tích hợp tra cứu mã vạch/QR để xác thực kết quả khi nhận trực tiếp.
      `,
      images: [],
    },
    {
      id: 3,
      name: 'Giao thông thông minh',
      description:
        'Cung cấp thông tin giao thông theo thời gian thực để giúp người dân di chuyển thuận lợi hơn.',
      icon: BarChart3,
      color: 'bg-purple-500',
      content:
        'Trước khi đi làm, một người dân ở địa phương xem camera tại tuyến đường mình sắp đi để biết có bị ngập lụt hay không.',
      features: `
        1. Xem camera giao thông trực tuyến ở nhiều tuyến đường và điểm đen tai nạn.
        2. Cập nhật tình trạng kẹt xe, ngập lụt, tai nạn, thi công theo thời gian thực.
        3. Gợi ý lộ trình thay thế tối ưu dựa trên dữ liệu lưu lượng và bản đồ.
        4. Cảnh báo tắc đường, sự kiện giao thông và gửi thông báo đến người dùng theo khu vực.
        5. Lập biểu đồ, thống kê mật độ giao thông theo khung giờ cho quản lý quy hoạch.
        6. Cho phép người dân gửi báo cáo vụ việc giao thông kèm vị trí và ảnh.
      `,
      images: [],
    },
    {
      id: 4,
      name: 'Y tế số',
      description:
        'Quản lý thông tin sức khỏe cá nhân và kết nối với các dịch vụ y tế như đặt lịch khám, tra cứu nhà thuốc.',
      icon: Shield,
      color: 'bg-red-500',
      content:
        'Người dân sử dụng Sổ sức khỏe điện tử trên app để xem lại lịch sử các lần khám bệnh, các loại thuốc đã dùng và lịch tiêm chủng của con mình.',
      features: `
        1. Hồ sơ sức khỏe điện tử: lưu lịch sử khám, chẩn đoán, toa thuốc và kết quả xét nghiệm.
        2. Đặt lịch khám trực tuyến tại cơ sở y tế gần nhất và nhận nhắc nhở lịch hẹn.
        3. Tra cứu thông tin nhà thuốc, thuốc, giá và hướng dẫn sử dụng; hỗ trợ tra tương tác thuốc.
        4. Quản lý lịch tiêm chủng, nhớ lịch và cung cấp giấy chứng nhận điện tử liên quan.
        5. Tích hợp telemedicine: tư vấn trực tuyến, gửi file hình ảnh cho bác sĩ và nhận toa điện tử.
        6. Cảnh báo sức khỏe dựa trên dữ liệu (ví dụ: lịch tái khám, thuốc sắp hết).
      `,
      images: [],
    },
    {
      id: 5,
      name: 'Giáo dục',
      description:
        'Cung cấp các tiện ích liên quan đến học tập cho phụ huynh và học sinh như tra cứu tuyển sinh, xem điểm, sổ liên lạc điện tử.',
      icon: Book,
      color: 'bg-yellow-500',
      content:
        'Phụ huynh vào app để tra cứu thông tin tuyển sinh đầu cấp cho con, xem điểm thi hoặc nhận thông báo từ nhà trường về lịch nghỉ học đột xuất.',
      features: `
        1. Tra cứu thông tin tuyển sinh, hồ sơ cần nộp và các mốc thời gian quan trọng.
        2. Xem điểm, kết quả học tập, bảng xếp hạng và lịch thi của học sinh.
        3. Sổ liên lạc điện tử: nhận thông báo, bài tập, và tin nhắn từ giáo viên.
        4. Hỗ trợ ghi nhận lý do nghỉ, xin phép và xác nhận thông tin trực tuyến.
        5. Công cụ giao bài tập, chấm điểm tự động và thống kê tiến bộ học tập.
        6. Tính năng liên lạc nhóm giữa phụ huynh, giáo viên và nhà trường, cùng lưu trữ tài liệu học tập.
      `,
      images: [],
    },
    {
      id: 6,
      name: 'Tin tức & Thông báo',
      description:
        'Là kênh thông tin chính thống, nhanh chóng và đáng tin cậy từ chính quyền địa phương, thay thế hoặc bổ sung cho loa phát thanh.',
      icon: Bell,
      color: 'bg-blue-500',
      content:
        'UBND Xã ra thông báo về lịch phun thuốc diệt muỗi. Thông báo này sẽ được đẩy trực tiếp đến điện thoại của tất cả người dân trong phường qua app.',
      features: `
        1. Đăng tải tin tức chính thức, văn bản hành chính và thông báo sự kiện công cộng.
        2. Gửi thông báo đẩy theo khu vực, nhóm dân cư hoặc toàn bộ địa bàn.
        3. Lưu trữ lịch sử thông báo, cho phép tra cứu theo ngày và loại thông báo.
        4. Tùy chọn nhận thông báo ưu tiên cho các loại sự cố khẩn cấp (thiên tai, dịch bệnh...).
        5. Hỗ trợ đa phương tiện: văn bản, hình ảnh, file PDF, liên kết và video.
        6. Cho phép người dân đăng ký nhận bản tin theo chủ đề (y tế, giao thông, giáo dục...).
      `,
      images: [],
    },
    {
      id: 7,
      name: 'Thương mại điện tử địa phương',
      description:
        'Tạo một "khu chợ online" cho các sản phẩm, đặc sản của địa phương, kết nối người sản xuất với người tiêu dùng.',
      icon: ShoppingCart,
      color: 'bg-green-500',
      content:
        'Một du khách đến Xã, mở app, vào mục "Chợ số" và đặt mua đặc sản từ một cơ sở sản xuất uy tín, sau đó được giao hàng đến tận nơi.',
      features: `
        1. Danh mục sản phẩm địa phương, quản lý gian hàng cho hộ sản xuất và cơ sở kinh doanh.
        2. Giỏ hàng, thanh toán trực tuyến và tích hợp các phương thức COD/QR/QR Pay.
        3. Hệ thống vận chuyển/đối tác giao hàng và theo dõi đơn hàng theo thời gian thực.
        4. Hệ thống đánh giá, bình luận và chứng thực nguồn gốc đặc sản địa phương.
        5. Chương trình khuyến mại, mã giảm giá và gói combo hỗ trợ quảng bá sản phẩm.
        6. Báo cáo bán hàng, quản lý tồn kho cơ bản cho người bán.
      `,
      images: [],
    },
  ],

  schools: [
    {
      id: 13,
      name: 'iClass Studio',
      description: 'Công cụ tạo bài giảng tương tác offline qua ứng dụng web và desktop.',
      icon: Video,
      color: 'bg-blue-500',
      content: 'Cung cấp công cụ soạn bài giảng tương tác, có thể xuất sang nhiều định dạng và chạy offline.',
      features: `
        1. Soạn nội dung bài giảng đa phương tiện (hình ảnh, video, câu hỏi tương tác).
        2. Hỗ trợ chế độ offline: xuất gói bài giảng chạy trên desktop/tablet mà không cần Internet.
        3. Thư viện mẫu bài giảng và tương tác kéo-thả giúp giáo viên tiết kiệm thời gian soạn giảng.
        4. Xuất bài giảng sang các định dạng mở: SCORM, PDF, HTML để tích hợp LMS.
        5. Tính năng nhúng câu hỏi tương tác và thu thập kết quả khi học sinh học offline.
        6. Hệ thống phiên bản bài giảng, cho phép quay lại và so sánh sửa đổi.
      `,
      images: [],
    },
    {
      id: 14,
      name: 'iClass Lesson Plan',
      description: 'Công cụ tạo kế hoạch bài dạy và xuất ra file Word.',
      icon: FileText,
      color: 'bg-green-500',
      content: 'Hỗ trợ giáo viên thiết kế kế hoạch giảng dạy tuần/tháng và xuất file Word theo chuẩn trường.',
      features: `
        1. Mẫu kế hoạch bài dạy theo khung chương trình và khung thời gian có sẵn.
        2. Tùy chỉnh mục tiêu, chuẩn đầu ra, hoạt động dạy-học và đánh giá cho từng tiết.
        3. Xuất trực tiếp sang file Word/PDF theo mẫu của trường hoặc theo chuẩn quốc gia.
        4. Lưu trữ và chia sẻ kế hoạch với tổ/nhóm chuyên môn để tham khảo và phản hồi.
        5. Tự động tính toán thời lượng và nhắc lịch biểu cho giáo viên.
        6. Thống kê lịch sử kế hoạch và hiệu suất áp dụng trên lớp học.
      `,
      images: [],
    },
    {
      id: 15,
      name: 'iClass Smart Room',
      description:
        'Tổ chức học tập trên máy tính bảng và tương tác với bảng thông minh. Giao và chấm bài tập tự động cho cả lớp. Hỗ trợ làm việc nhóm, thống kê thi đua.',
      icon: Users,
      color: 'bg-purple-500',
      content: 'Quản lý lớp học số, điều phối nội dung lên bảng thông minh và tương tác theo thời gian thực.',
      features: `
        1. Điều khiển nội dung lên bảng thông minh và đồng bộ tới máy tính bảng học sinh.
        2. Giao bài tập trực tiếp, thu bài tự động và chấm điểm sơ bộ bằng hệ thống.
        3. Hỗ trợ hoạt động nhóm: chia nhóm, theo dõi tiến độ và hiển thị kết quả nhóm.
        4. Thống kê thi đua, điểm số, và phản hồi ngay lập tức cho học sinh.
        5. Tích hợp công cụ vẽ, chú thích và ghi màn hình để tiết học sinh động.
        6. Hệ thống quyền quản trị cho giáo viên, trợ giảng và quản trị nhà trường.
      `,
      images: [],
    },
    {
      id: 16,
      name: 'iClass LMS',
      description:
        'Quản lý ngân hàng câu hỏi, bài thi, bài tập. Giao bài tập về nhà, chấm bài tự động và thủ công. Chia sẻ học liệu và lưu trữ dữ liệu trên cloud.',
      icon: BarChart3,
      color: 'bg-red-500',
      content: 'Nền tảng LMS cho trường học quản lý bài kiểm tra, ngân hàng câu hỏi và kho học liệu.',
      features: `
        1. Quản lý ngân hàng câu hỏi theo chủ đề, độ khó và dạng đề (trắc nghiệm, tự luận).
        2. Tạo đề thi tự động, phân phối đề cho học sinh và chấm tự động cho câu trắc nghiệm.
        3. Giao bài tập trực tuyến, nhận file và chấm thủ công cho phần tự luận.
        4. Lưu trữ học liệu trên cloud, phân quyền truy cập theo vai trò.
        5. Báo cáo tiến độ học tập, phân tích lỗi sai phổ biến và đề xuất ôn tập.
        6. Tích hợp hệ thống điểm và sổ điểm điện tử cho phụ huynh tra cứu.
      `,
      images: [],
    },
    {
      id: 17,
      name: 'iClass Student',
      description: 'Làm bài tập về nhà, truy cập học liệu và tham gia các hoạt động "thách đấu".',
      icon: User,
      color: 'bg-yellow-500',
      content: 'Ứng dụng dành cho học sinh: làm bài, xem điểm, nhận phản hồi và cạnh tranh lành mạnh.',
      features: `
        1. Giao diện thân thiện cho học sinh làm bài tập trực tuyến và nộp bài.
        2. Truy cập kho học liệu và video bài giảng theo danh mục lớp/chủ đề.
        3. Tham gia thử thách, mini-game học tập để tăng tương tác và động lực.
        4. Nhận thông báo nhắc bài, lịch kiểm tra và phản hồi từ giáo viên.
        5. Lịch sử học tập cá nhân, thống kê thời gian học và điểm mạnh/yếu.
        6. Tùy chọn học offline: tải bài học về máy và đồng bộ khi có Internet.
      `,
      images: [],
    },
    {
      id: 18,
      name: 'iClass Parent',
      description:
        'Kết nối phụ huynh với giáo viên và nhà trường. Nhận thông báo hàng ngày về kết quả học tập của con.',
      icon: Users,
      color: 'bg-blue-500',
      content:
        'Ứng dụng cho phụ huynh theo dõi tình hình học tập, nhận thông báo và trao đổi với giáo viên chủ nhiệm.',
      features: `
        1. Nhận thông báo về điểm số, bài tập, và thông tin từ nhà trường ngay trên điện thoại.
        2. Xem bảng điểm, nhận xét của giáo viên và lịch thi của con.
        3. Trao đổi trực tiếp với giáo viên qua tin nhắn hoặc đặt lịch họp phụ huynh.
        4. Nhận thông tin sự kiện, thu chi và thông báo khẩn cấp từ nhà trường.
        5. Quyền kiểm soát truy cập tài liệu và quyền quản lý nhiều học sinh trong cùng tài khoản.
        6. Hướng dẫn hỗ trợ phụ huynh sử dụng các công cụ giáo dục điện tử.
      `,
      images: [],
    },
    {
      id: 19,
      name: 'iClass Control',
      description:
        'Kiểm soát ứng dụng và thông tin truy cập internet trên máy tính bảng của học sinh.',
      icon: Settings,
      color: 'bg-green-500',
      content:
        'Công cụ quản trị cho nhà trường để kiểm soát quyền truy cập, ứng dụng và nội dung trên thiết bị học sinh.',
      features: `
        1. Quản lý ứng dụng được phép/cấm trên thiết bị học sinh theo lớp hoặc cá nhân.
        2. Giới hạn truy cập Internet theo giờ học, chặn trang web không phù hợp.
        3. Đồng bộ cấu hình thiết bị, cập nhật phần mềm và cài đặt từ xa.
        4. Báo cáo hoạt động thiết bị: ứng dụng sử dụng, thời lượng học và thời gian offline.
        5. Chế độ khoá màn hình khi cần tập trung trong giờ học và mở từ xa khi kết thúc.
        6. Hỗ trợ quản trị phân quyền: hiệu trưởng, giáo viên và quản trị viên CNTT.
      `,
      images: [],
    },
  ],

  enterprise: [
    {
      id: 20,
      name: 'Sáng tạo nội dung tự động (QTS AI)',
      description:
        'QTS AI có khả năng tạo ra các loại nội dung đa dạng như bài viết chuẩn SEO, nội dung quảng cáo, kịch bản video, bài đăng trên mạng xã hội, và nhiều hơn nữa. Nền tảng này được tích hợp các mô hình ngôn ngữ tiên tiến và được tinh chỉnh để phù hợp với tiếng Việt.',
      icon: FileText,
      color: 'bg-blue-500',
      content:
        'Nền tảng hỗ trợ doanh nghiệp tạo nội dung nhanh, đa dạng và tối ưu cho từng kênh truyền thông.',
      features: `
        1. Sinh bài viết chuẩn SEO theo từ khoá, độ dài và giọng văn mong muốn.
        2. Tạo nhiều biến thể nội dung cho quảng cáo, tagline, mô tả sản phẩm và bài đăng mạng xã hội.
        3. Xuất nội dung theo mẫu kịch bản video hoặc kịch bản livestream.
        4. Công cụ chỉnh sửa và tinh chỉnh ngôn ngữ, kiểm tra đạo văn và tối ưu readability.
        5. Lưu lịch sử phiên bản, quản lý dự án nội dung và phân quyền cho team marketing.
        6. Tích hợp API để tự động hoá việc tạo nội dung từ hệ thống nội bộ.
      `,
      images: [],
      trialLink: '/he-sinh-thai/cho-ung-dung/20/demo',
      benefits: [
        {
          title: 'Tốc độ sản xuất vượt trội',
          description: 'Tiết kiệm lên tới 80% thời gian nghiên cứu và soạn thảo bài viết nhờ động cơ AI thế hệ mới.',
          iconName: 'Zap'
        },
        {
          title: 'Tối ưu hóa chuẩn SEO',
          description: 'Tích hợp bộ luật phân tích mật độ từ khóa, liên kết và chấm điểm chuẩn On-page thời gian thực.',
          iconName: 'Search'
        },
        {
          title: 'Đa dạng kênh truyền thông',
          description: 'Hỗ trợ đồng thời bài viết Blog dài, nội dung quảng cáo mạng xã hội và kịch bản video ngắn.',
          iconName: 'Sparkles'
        }
      ],
      useCases: [
        {
          step: 'Bước 1: Thiết lập mục tiêu',
          title: 'Nhập từ khóa & Chủ đề',
          description: 'Người dùng cung cấp từ khóa chính, lựa chọn đối tượng độc giả và giọng điệu truyền thông (vui vẻ, chuyên nghiệp, khoa học).'
        },
        {
          step: 'Bước 2: AI phác thảo dàn ý',
          title: 'Duyệt cấu trúc bài viết',
          description: 'QTS AI phân tích xu hướng tìm kiếm và xây dựng bộ khung đề mục (H2, H3, H4) chuẩn SEO để người dùng phê duyệt trước khi viết.'
        },
        {
          step: 'Bước 3: Tự động hoàn thiện',
          title: 'Sinh nội dung và xuất bản',
          description: 'Hệ thống hoàn thành bài viết đầy đủ chỉ trong 30 giây, tự động định dạng markdown chuyên nghiệp sẵn sàng đưa lên website.'
        }
      ]
    },
    {
      id: 21,
      name: 'Xây dựng Trợ lý ảo (AI Agent)',
      description:
        'Khả năng tạo ra các trợ lý ảo thông minh. Các AI Agent này có thể được "huấn luyện" từ dữ liệu riêng của doanh nghiệp để thực hiện các nhiệm vụ chuyên biệt như tư vấn bán hàng, chăm sóc khách hàng tự động, hoặc trả lời các câu hỏi về chính sách nội bộ.',
      icon: User,
      color: 'bg-green-500',
      content:
        'Tạo trợ lý ảo chuyên biệt cho phòng ban: sale, CSKH, HR, tài chính... tích hợp dữ liệu nội bộ.',
      features: `
        1. Huấn luyện agent từ tài liệu nội bộ (FAQ, SOP, chính sách, knowledge base).
        2. Hỗ trợ kịch bản hội thoại, chuyển escalate đến nhân viên khi cần và log cuộc hội thoại.
        3. Tích hợp đa kênh: web chat, Zalo, Facebook Messenger, và hệ thống CRM nội bộ.
        4. Tùy biến ngôn ngữ và giọng điệu theo thương hiệu, hỗ trợ tiếng Việt chuẩn và tiếng địa phương nếu cần.
        5. Theo dõi KPI: tỷ lệ trả lời tự động, tỉ lệ chuyển cho nhân viên, thời gian giải quyết.
        6. Bảo mật dữ liệu và phân quyền truy cập theo vai trò doanh nghiệp.
      `,
      images: ["/images/miniapp/SCR-20260411-nruo.png"],
      benefits: [
        {
          title: 'Phản hồi tức thì 24/7',
          description: 'Trả lời mọi câu hỏi của khách hàng ngay lập tức mà không cần nhân viên trực đêm hay ngoài giờ.',
          iconName: 'Clock'
        },
        {
          title: 'Tuyệt đối chuẩn xác',
          description: 'Huấn luyện trực tiếp từ dữ liệu nội bộ được doanh nghiệp phê duyệt, không bị ảnh hưởng bởi thông tin rác.',
          iconName: 'Shield'
        },
        {
          title: 'Tiết kiệm chi phí vận hành',
          description: 'Giảm tải đến 70% các yêu cầu hỗ trợ trùng lặp, giải phóng năng lực cho đội ngũ tư vấn chuyên sâu.',
          iconName: 'Target'
        }
      ],
      useCases: [
        {
          step: 'Bước 1: Nạp tri thức doanh nghiệp',
          title: 'Tải lên dữ liệu huấn luyện',
          description: 'Doanh nghiệp nạp tệp tài liệu PDF, link website hoặc file Excel bảng giá, tính năng dịch vụ vào hệ thống bảo mật.'
        },
        {
          step: 'Bước 2: Cấu hình cá nhân hóa',
          title: 'Thiết kế hành vi & Giọng điệu',
          description: 'Thiết lập tên gọi trợ lý ảo, tính cách (chu đáo, lịch thiệp), phân quyền giải đáp và tích hợp kênh Zalo/Messenger/Webchat.'
        },
        {
          step: 'Bước 3: Vận hành & Giám sát',
          title: 'Trả lời tự động & Chuyển giao',
          description: 'AI Agent giải đáp khách hàng thông minh. Trường hợp gặp câu hỏi phức tạp hoặc yêu cầu báo giá, Agent tự chuyển quyền về CSKH thực tế.'
        }
      ]
    },
    {
      id: 22,
      name: 'AI Assessment Năng lực Công nghệ',
      description:
        'Đánh giá mức trưởng thành số hóa doanh nghiệp qua 5 nhóm tiêu chí. Scoring engine cố định, AI phân tích sâu, xuất báo cáo PDF và roadmap cải thiện 6 tháng.',
      icon: BarChart3,
      color: 'bg-indigo-500',
      content:
        'Doanh nghiệp trả lời bộ câu hỏi đánh giá → nhận điểm năng lực, biểu đồ radar, mức trưởng thành số, 3 điểm yếu chính và đề xuất công cụ phù hợp.',
      features: `
        1. Bộ câu hỏi 5 nhóm: Hạ tầng, Dữ liệu, Quy trình, Nhân sự, AI Readiness.
        2. Scoring engine cố định — điểm logic minh bạch, AI chỉ phân tích kết quả.
        3. Dashboard kết quả: overall score, radar chart, maturity level (Level 1–5).
        4. AI phân tích executive summary, roadmap 6 tháng, đề xuất công cụ.
        5. Xuất PDF báo cáo tự động gửi qua email cho sales follow-up.
        6. Lưu dữ liệu lead: công ty, ngành, doanh thu, pain points, score.
      `,
      images: [],
      trialLink: '/he-sinh-thai/cho-ung-dung/22/assessment',
      benefits: [
        {
          title: 'Đo lường khách quan 100%',
          description: 'Báo cáo điểm số dựa trên bộ tiêu chí chuẩn hóa công nghệ quốc tế, triệt tiêu mọi cảm nhận chủ quan.',
          iconName: 'LineChart'
        },
        {
          title: 'Hành động thực tế tức thì',
          description: 'Nhận lộ trình cải thiện công nghệ 6 tháng được cá nhân hóa hoàn toàn phù hợp với thực trạng hiện hữu.',
          iconName: 'Target'
        },
        {
          title: 'Đồng bộ hóa đội ngũ',
          description: 'Giúp ban lãnh đạo và bộ phận công nghệ có chung góc nhìn và sự đồng thuận về kế hoạch chuyển đổi số.',
          iconName: 'Users'
        }
      ],
      useCases: [
        {
          step: 'Bước 1: Khảo sát thực tế',
          title: 'Hoàn thành bộ câu hỏi',
          description: 'Đại diện doanh nghiệp điền câu hỏi khảo sát ngắn xoay quanh hạ tầng số, quy trình làm việc và chất lượng nguồn nhân lực.'
        },
        {
          step: 'Bước 2: AI chấm điểm & Phân tích',
          title: 'Tính toán biểu đồ radar',
          description: 'Scoring engine phân tích phản hồi, tính toán điểm số cho từng nhóm tiêu chí và phác thảo sơ đồ trưởng thành công nghệ.'
        },
        {
          step: 'Bước 3: Nhận tài liệu chiến lược',
          title: 'Xuất báo cáo PDF & Lộ trình',
          description: 'Hệ thống gửi trực tiếp báo cáo chiến lược chi tiết, chỉ rõ 3 lỗ hổng bảo mật/vận hành lớn nhất và đề xuất công cụ khắc phục.'
        }
      ]
    },
    {
      id: 23,
      name: 'Công cụ tính thuế cho doanh nghiệp',
      description:
        'Tính nhanh VAT, thuế TNDN, BHXH, lương Gross/Net và lợi nhuận sau thuế — công cụ tham khảo cho kế toán và HR.',
      icon: Calculator,
      color: 'bg-amber-500',
      content:
        'Bộ máy tính thuế tích hợp giúp doanh nghiệp ước tính nghĩa vụ thuế và chi phí nhân sự ngay trên trình duyệt, không cần đăng nhập.',
      features: `
        1. Tính VAT: giá trước/sau VAT, số tiền thuế theo tỷ lệ 0%, 5%, 8%, 10%.
        2. Tính thuế TNDN: lợi nhuận chịu thuế từ doanh thu và chi phí hợp lệ / không hợp lệ.
        3. Tính lương Gross → Net và Net → Gross với giảm trừ gia cảnh và vùng lương.
        4. Tính BHXH người lao động (10,5%) theo trần lương tối thiểu vùng.
        5. Tính lợi nhuận sau thuế nhanh từ doanh thu và tổng chi phí.
        6. Máy tính hóa đơn VAT cho xuất hóa đơn.
        7. Kết quả realtime, layout Input | Output rõ ràng trên mọi thiết bị.
      `,
      images: [],
      trialLink: '/he-sinh-thai/cho-ung-dung/23/tax-calculator',
      benefits: [
        {
          title: 'Cập nhật pháp luật hiện hành',
          description: 'Tích hợp các văn bản quy phạm pháp luật, mức thuế suất và trần BHXH mới nhất của Bộ Tài chính Việt Nam.',
          iconName: 'Shield'
        },
        {
          title: 'Báo cáo chi phí tức thời',
          description: 'Nhập thông số và nhận ngay kết quả biểu đồ phân tích cơ cấu thuế, quỹ lương trực quan dưới 1 giây.',
          iconName: 'Zap'
        },
        {
          title: 'Bảo mật dữ liệu tài chính',
          description: 'Hoạt động hoàn toàn trên trình duyệt người dùng, cam kết không ghi nhận hay lưu trữ thông tin nhạy cảm.',
          iconName: 'Lock'
        }
      ],
      useCases: [
        {
          step: 'Bước 1: Lựa chọn nghiệp vụ',
          title: 'Chọn loại biểu mẫu tính toán',
          description: 'Kế toán hoặc nhân sự lựa chọn tác vụ mong muốn: Tính lương Gross/Net, Ước tính thuế TNDN hoặc Khai báo hóa đơn VAT.'
        },
        {
          step: 'Bước 2: Nhập số liệu thô',
          title: 'Điền thông số tài chính',
          description: 'Điền các trường dữ liệu cần thiết (Lương cơ bản, số người phụ ước tính, doanh thu chịu thuế, chi phí hợp lý).'
        },
        {
          step: 'Bước 3: Nhận cơ cấu chi phí',
          title: 'Xuất bảng phân rã chi phí',
          description: 'Nhận kết quả tính toán chi tiết dưới dạng bảng và biểu đồ cấu trúc tiền lương/thuế, dễ dàng copy xuất sang file Excel.'
        }
      ]
    },
    {
      id: 24,
      name: 'AI Hỗ trợ đăng ký Sáng chế (Patent)',
      description:
        'Chatbot đánh giá sơ bộ khả năng đăng ký patent, checklist hồ sơ và bản nháp mô tả sáng chế — tham khảo theo Luật SHTT Việt Nam.',
      icon: Lightbulb,
      color: 'bg-violet-500',
      content:
        'Trợ lý AI dẫn dắt thu thập thông tin sáng chế, phân tích tính mới, tính sáng tạo và khả năng áp dụng công nghiệp, xuất báo cáo nháp hồ sơ.',
      features: `
        1. Chatbot hỏi đáp tuần tự ~12 câu về giải pháp kỹ thuật và bối cảnh nộp đơn.
        2. Gom dữ liệu thành JSON có cấu trúc để phân tích nhất quán.
        3. Scoring engine cố định đánh giá mức độ đủ điều kiện (0–100).
        4. AI phân tích tính mới, tính sáng tạo, áp dụng công nghiệp bằng tiếng Việt.
        5. Checklist tài liệu cần chuẩn bị cho hồ sơ patent.
        6. Bản nháp: tiêu đề, tóm tắt, khung claims và mô tả chi tiết.
      `,
      images: [],
      trialLink: '/he-sinh-thai/cho-ung-dung/24/patent',
      benefits: [
        {
          title: 'Đánh giá tính bảo hộ sơ bộ',
          description: 'Sử dụng công nghệ AI để rà soát giải pháp kỹ thuật so với kho sáng chế hiện hành để chấm điểm khả thi.',
          iconName: 'Search'
        },
        {
          title: 'Nháp tài liệu kỹ thuật chuẩn',
          description: 'Tự động hóa xây dựng kết cấu bản mô tả kỹ thuật (Technical Descriptions) và Yêu cầu bảo hộ theo văn phong pháp chế.',
          iconName: 'FileText'
        },
        {
          title: 'Tối ưu hóa thời gian R&D',
          description: 'Giúp nhóm nghiên cứu định vị rõ ràng giá trị độc bản của phát minh, giảm rủi ro trùng lặp ý tưởng đã đăng ký.',
          iconName: 'Clock'
        }
      ],
      useCases: [
        {
          step: 'Bước 1: Mô tả giải pháp',
          title: 'Cung cấp ý tưởng công nghệ',
          description: 'Nhà sáng chế trả lời các câu hỏi dẫn dắt của AI về vấn đề kỹ thuật cần giải quyết và giải pháp khắc phục hiện tại.'
        },
        {
          step: 'Bước 2: AI rà soát & Đánh giá',
          title: 'Đối chiếu và Phân tích tính mới',
          description: 'AI thực hiện phân tích chuyên sâu giải pháp, đánh giá mức độ sáng tạo và xếp hạng khả năng được cấp bằng Patent (0-100%).'
        },
        {
          step: 'Bước 3: Tạo bản thảo hồ sơ',
          title: 'Tải về cấu trúc đơn xin cấp phép',
          description: 'Nhận bộ tài liệu hướng dẫn đăng ký, checklist hồ sơ bắt buộc và bản thảo mô tả kỹ thuật hoàn chỉnh để biên tập thêm.'
        }
      ]
    },
    {
      id: 25,
      name: 'Trợ lý Ảo Đào tạo Nội bộ (Onboarding Bot)',
      description:
        'Chatbot hỗ trợ nhân viên mới giải đáp quy trình, chính sách công ty và văn hóa doanh nghiệp 24/7 — giảm tải cho HR, không cần hỗ trợ 1-1.',
      icon: GraduationCap,
      color: 'bg-teal-500',
      content:
        'Trợ lý AI được huấn luyện từ tài liệu nội bộ (SOP, chính sách HR, văn hóa công ty) để trả lời câu hỏi của nhân viên mới ngay lập tức.',
      features: `
        1. Hỏi đáp tự do về quy trình nghỉ phép, OT, chấm công và chính sách phúc lợi.
        2. Hướng dẫn lịch trình onboarding tuần đầu và cơ cấu tổ chức công ty.
        3. Giải thích giá trị cốt lõi, văn hóa doanh nghiệp và quy tắc ứng xử nội bộ.
        4. Hỗ trợ quy trình IT: email, thiết bị, phần mềm và quyền truy cập hệ thống.
        5. Gợi ý câu hỏi nhanh theo chủ đề phổ biến cho nhân viên mới.
        6. Chuyển tiếp đến HR khi câu hỏi vượt phạm vi hoặc cần xử lý cá nhân.
      `,
      images: [],
      trialLink: '/he-sinh-thai/cho-ung-dung/25/onboarding',
      benefits: [
        {
          title: 'Hòa nhập văn hóa siêu tốc',
          description: 'Nhân viên mới tự tin tra cứu mọi nội quy, giá trị cốt lõi công ty mà không sợ e ngại hay làm phiền đồng nghiệp.',
          iconName: 'Sparkles'
        },
        {
          title: 'Cắt giảm 70% khối lượng HR',
          description: 'Tự động giải đáp toàn bộ thắc mắc phổ biến về kỳ hạn lương, quy chế xin nghỉ phép, quyền lợi BHXH.',
          iconName: 'Users'
        },
        {
          title: 'Số hóa dữ liệu đào tạo',
          description: 'Quy chuẩn hóa toàn bộ các tài liệu hướng dẫn nội bộ (SOP) thành cổng tri thức thông minh, tương tác trực tiếp.',
          iconName: 'BookOpen'
        }
      ],
      useCases: [
        {
          step: 'Bước 1: Nạp nội quy & SOP',
          title: 'Đồng bộ hóa cẩm nang nhân viên',
          description: 'HR tải lên cẩm nang nhân viên, quy chế đãi ngộ, sơ đồ tổ chức và hướng dẫn thiết lập thiết bị CNTT.'
        },
        {
          step: 'Bước 2: Tiếp đón nhân viên mới',
          title: 'Kích hoạt tài khoản tương tác',
          description: 'Trong ngày đầu nhận việc, nhân viên nhận được link chat với Bot để bắt đầu hành trình tự học và hỏi đáp tự do.'
        },
        {
          step: 'Bước 3: Theo dõi & Cập nhật',
          title: 'Phát hiện lỗ hổng tri thức',
          description: 'Hệ thống báo cáo các chủ đề được nhân viên quan tâm nhiều nhất, giúp bộ phận nhân sự điều chỉnh và tối ưu quy trình đào tạo kịp thời.'
        }
      ]
    }
  ],
};

export type AppCategory = keyof typeof MINI_APPS;

export const APP_CATEGORY_ORDER: AppCategory[] = ['enterprise', 'localGovernment', 'schools'];

export const APP_CATEGORY_NAMES: Record<AppCategory, string> = {
  enterprise: 'Cho Doanh nghiệp',
  localGovernment: 'Chính quyền địa phương',
  schools: 'Cho Trường học',
};

const COMING_SOON_CATEGORIES: AppCategory[] = ['localGovernment', 'schools'];

export function isAppComingSoon(category: AppCategory, app: MiniApp): boolean {
  return COMING_SOON_CATEGORIES.includes(category) && !app.trialLink;
}
