import { Calculator, BarChart3, FileText, DollarSign, Building, TrendingUp, Users, Star, ShoppingCart, Search, User, Briefcase, Target, Clock, Shield, Settings, Building2, Calendar, Video, Link, CheckSquare, Repeat, Package, Globe, Image, Book, Bell, Leaf } from "lucide-react";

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
      features:`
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
      features:`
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

  aiForLocalGovernment: [
    {
      id: 8,
      name: 'AI Camera Giám sát Thông minh',
      description:
        'Tự động phân tích hình ảnh từ hệ thống camera an ninh của xã để phát hiện các sự kiện bất thường như: tụ tập đông người, đổ rác sai quy định, vi phạm giao thông, vật thể bị bỏ quên... Hệ thống sẽ ngay lập tức gửi cảnh báo đến cán bộ phụ trách.',
    icon: Video,
      color: 'bg-purple-500',
      content:
        'Môi trường sống an toàn hơn, các vấn đề về an ninh trật tự, vệ sinh môi trường được phát hiện và xử lý kịp thời mà không cần chờ người dân phản ánh.',
      features: `
        1. Phân tích video theo thời gian thực để phát hiện hành vi bất thường (tập trung đông người, đổ rác...).
        2. Cảnh báo tự động gửi đến cán bộ phụ trách kèm ảnh/chữ ký thời gian và vị trí camera.
        3. Lưu trữ sự kiện đã phát hiện theo lịch sử để tra cứu bằng bộ lọc (ngày, loại sự kiện).
        4. Tùy chỉnh ngưỡng cảnh báo, vùng quan tâm (ROI) và chế độ ban đêm.
        5. Hỗ trợ xuất báo cáo định kỳ và tích hợp với hệ thống quản lý sự cố.
        6. Bảo mật dữ liệu: mã hóa lưu trữ và quyền truy cập theo vai trò.
      `,
      images: [],
    },
    {
      id: 9,
      name: 'Trợ lý ảo (Chatbot) 24/7',
      description:
        'Xây dựng một chatbot thông minh trên App Cư dân và Cổng thông tin của xã, có khả năng trả lời tự động và chính xác 90% các câu hỏi thường gặp của người dân về thủ tục hành chính, giờ làm việc, các loại giấy tờ cần thiết...',
    icon: User,
      color: 'bg-red-500',
      content:
        'Được giải đáp thắc mắc về thủ tục hành chính ngay lập tức vào bất kỳ thời điểm nào (kể cả ngoài giờ hành chính), không cần gọi điện hay đến trực tiếp UBND xã.',
      features: `
        1. Trả lời tự động các câu hỏi thường gặp về thủ tục, giấy tờ, giờ làm việc và địa điểm.
        2. Chuyển cuộc hội thoại đến cán bộ phụ trách khi cần hỗ trợ chuyên sâu hoặc xử lý hồ sơ.
        3. Hỗ trợ nhiều kịch bản: hướng dẫn nộp hồ sơ, tra cứu kết quả, đặt lịch hẹn.
        4. Học liên tục từ dữ liệu thực tế để cải thiện độ chính xác trả lời.
        5. Giao diện chat đa nền tảng: app di động, web portal và tích hợp trên Zalo/Facebook nếu cần.
        6. Báo cáo thống kê câu hỏi phổ biến để cơ quan điều chỉnh chính sách thông tin.
      `,
      images: [],
    },
    {
      id: 10,
      name: 'AI Phân tích Phản ánh',
      description:
        'Tự động "đọc" và phân loại hàng trăm phản ánh của người dân gửi về mỗi ngày, nhận diện các vấn đề khẩn cấp, xác định các khu vực có nhiều vấn đề nhức nhối và tổng hợp thành báo cáo trực quan cho lãnh đạo.',
    icon: TrendingUp,
      color: 'bg-yellow-500',
      content:
        'Các phản ánh, đặc biệt là các vấn đề khẩn cấp, được hệ thống nhận diện và chuyển đến đúng cán bộ xử lý nhanh hơn, giúp vấn đề được giải quyết hiệu quả hơn.',
      features: `
        1. Phân tích ngôn ngữ tự nhiên (NLP) để trích xuất chủ đề, địa điểm và mức độ khẩn cấp từ nội dung phản ánh.
        2. Tự động phân loại và gán thẻ phản ánh theo loại nghiệp vụ và đơn vị xử lý.
        3. Ưu tiên và cảnh báo phản ánh khẩn cấp (ví dụ: sự cố an toàn, thiên tai).
        4. Tổng hợp báo cáo trực quan: heatmap khu vực, biểu đồ xu hướng theo thời gian.
        5. Tích hợp API cho hệ thống quản lý nội bộ để chuyển giao công việc tự động.
        6. Hệ thống học từ phản hồi để tăng độ chính xác phân loại theo thời gian.
      `,
      images: [],
    },
    {
      id: 11,
      name: 'AI Dự báo Rủi ro',
      description:
        'Phân tích dữ liệu về thời tiết, môi trường, y tế... trong quá khứ để đưa ra các mô hình dự báo sớm về nguy cơ (ví dụ: nguy cơ ngập úng tại một số khu vực khi có mưa lớn, nguy cơ bùng phát dịch sốt xuất huyết...).',
    icon: Globe,
      color: 'bg-blue-500',
      content:
        'Nhận được các cảnh báo sớm và khuyến nghị cụ thể để chủ động phòng, chống thiên tai, dịch bệnh, bảo vệ an toàn cho bản thân và gia đình.',
      features: `
        1. Thu thập và hợp nhất dữ liệu: thời tiết, mực nước, lịch sử sự cố, dữ liệu y tế địa phương.
        2. Mô hình dự báo rủi ro theo khu vực (ngập lụt, dịch bệnh, cháy rừng...) với mức xác suất.
        3. Gửi cảnh báo sớm và khuyến nghị hành động cho chính quyền và người dân.
        4. Bảng điều khiển trực quan cho lãnh đạo: bản đồ rủi ro, kịch bản ứng phó theo mức độ.
        5. Hỗ trợ kịch bản lập kế hoạch phòng chống (tăng cường kiểm soát dịch, phân bổ nguồn lực).
        6. Khả năng tinh chỉnh mô hình dựa trên dữ liệu thực tế sau mỗi sự kiện.
      `,
      images: [],
    },
    {
      id: 12,
      name: 'AI cho Nông nghiệp',
      description:
        'Phân tích hình ảnh cây trồng do người dân gửi lên qua app để nhận diện sớm sâu bệnh, từ đó đưa ra các khuyến nghị về phương pháp điều trị, giúp cán bộ nông nghiệp hỗ trợ người dân hiệu quả hơn.',
    icon: Leaf,
      color: 'bg-green-500',
      content:
        'Nông dân được hỗ trợ kỹ thuật nhanh chóng, chính xác, giúp tăng năng suất cây trồng, giảm thiểu thiệt hại do sâu bệnh và cải thiện thu nhập.',
      features: `
        1. Nhận diện sâu bệnh, thiếu dinh dưỡng và stress trên cây trồng qua hình ảnh và mô tả.
        2. Đưa ra khuyến nghị xử lý (thuốc, liều lượng, biện pháp canh tác) theo loại cây và giai đoạn phát triển.
        3. Gợi ý lịch chăm sóc, tưới tiêu và gieo trồng tối ưu dựa trên điều kiện địa phương.
        4. Kết nối với cán bộ khuyến nông để hỗ trợ chuyên môn trực tiếp khi cần.
        5. Lưu trữ hồ sơ đồng ruộng, nhật ký canh tác và hiệu quả qua các mùa vụ.
        6. Hỗ trợ cảnh báo sâu bệnh theo khu vực và đề xuất biện pháp phòng ngừa cộng đồng.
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
      images: [],
    },
    {
      id: 22,
      name: 'Tối ưu hóa cho SEO',
      description:
        'Nền tảng cung cấp các công cụ giúp người dùng tạo ra nội dung không chỉ sáng tạo mà còn được tối ưu hóa cho các công cụ tìm kiếm, giúp cải thiện thứ hạng website.',
    icon: Search,
      color: 'bg-purple-500',
      content:
        'Bộ công cụ SEO giúp phân tích từ khoá, tối ưu nội dung và theo dõi hiệu suất tìm kiếm.',
      features: `
        1. Phân tích từ khoá: đề xuất từ khoá chính/phụ, volume và độ khó cạnh tranh.
        2. Kiểm tra on-page SEO: thẻ title, meta description, heading, tối ưu mật độ từ khoá.
        3. Gợi ý cấu trúc nội dung thân thiện với SEO (outline, heading, internal link).
        4. Tích hợp với analytics để theo dõi traffic, CTR và thứ hạng từ khoá theo thời gian.
        5. Tự động tối ưu tiêu đề và meta cho nhiều trang cùng lúc (bulk actions).
        6. Báo cáo SEO định kỳ và cảnh báo khi có sự sụt giảm thứ hạng.
      `,
      images: [],
    },
    {
      id: 23,
      name: 'Cá nhân hóa và tích hợp',
      description:
        'Doanh nghiệp có thể dễ dàng tùy chỉnh giao diện và chức năng của AI để phù hợp với nhận diện thương hiệu và nhu cầu cụ thể.',
    icon: Settings,
      color: 'bg-red-500',
      content:
        'Khả năng tích hợp sâu và cá nhân hóa giúp doanh nghiệp dùng AI như một phần của hệ sinh thái nội bộ.',
      features: `
        1. Tùy chỉnh giao diện, tone-of-voice và kịch bản tương tác theo thương hiệu.
        2. API/SDK để tích hợp chức năng AI vào website, app và hệ thống nội bộ.
        3. Đồng bộ dữ liệu CRM, ERP để agent có thể trả lời dựa trên thông tin khách hàng thực tế.
        4. Quản lý phiên bản và cấu hình deployment cho các môi trường (test/production).
        5. Hỗ trợ plugin/connector cho hệ thống phổ biến (Slack, Zendesk, Salesforce...).
        6. Báo cáo hiệu suất tích hợp và phân tích hành vi người dùng sau khi áp dụng cá nhân hóa.
      `,
      images: [],
    },
    {
      id: 24,
      name: 'Kho ứng dụng Quản trị hợp nhất (Tổng quan)',
      description:
        'Mô hình "Kho mini app" quản trị hợp nhất cho phép doanh nghiệp bắt đầu với vài ứng dụng thiết yếu và mở rộng khi có nhu cầu.',
    icon: Package,
      color: 'bg-yellow-500',
      content:
        'Nền tảng kho mini-app giúp tập trung quản trị, chia sẻ dữ liệu và mở rộng tính năng cho doanh nghiệp.',
      features: `
        1. Quản lý tập trung các mini-app: cài đặt, phân quyền và điều phối cập nhật.
        2. Dữ liệu liên thông giữa phòng ban, cho phép chia sẻ user, dữ liệu và báo cáo.
        3. Dashboard tổng quan: KPI, báo cáo đa chiều và cảnh báo nghiệp vụ quan trọng.
        4. Nền tảng mở, hỗ trợ tích hợp bên thứ ba qua API và webhook.
        5. Triển khai mô-đun theo nhu cầu: bắt đầu nhỏ và mở rộng từng bước.
        6. Hỗ trợ di động (iOS/Android) và web, với quản trị người dùng và bảo mật doanh nghiệp.
      `,
      images: [],
    },
  ],
};
