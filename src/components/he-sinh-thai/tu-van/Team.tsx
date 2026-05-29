import Image from "next/image";

const Team = () => {
  const teamMembers = [
    {
      name: "Nguyễn Văn An",
      position: "Giám đốc điều hành",
      description: "Hơn 15 năm kinh nghiệm trong lĩnh vực tư vấn quản lý và phát triển doanh nghiệp.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Trần Thị Minh",
      position: "Trưởng phòng Phát triển Lãnh đạo",
      description: "Chuyên gia đào tạo lãnh đạo được chứng nhận bởi FranklinCovey.",
      image: "https://images.unsplash.com/photo-1736321846342-79d0b17d5d85?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Lê Hoàng Nam",
      position: "Trưởng phòng Balanced Scorecard",
      description: "Chuyên gia triển khai hệ thống BSC với kinh nghiệm tại nhiều tập đoàn lớn.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Phạm Thị Hương",
      position: "Chuyên gia Đánh giá Nhân tài",
      description: "Được chứng nhận Hogan Assessments, chuyên về đánh giá và phát triển nhân tài.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Võ Minh Tuấn",
      position: "Trưởng phòng Quản trị Nhân sự",
      description: "Chuyên gia SHRM với kinh nghiệm tư vấn HR cho các doanh nghiệp đa quốc gia.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Đỗ Thị Lan",
      position: "Trưởng phòng Tư vấn Chiến lược",
      description: "MBA từ Singapore, chuyên về phát triển chiến lược và chuyển đổi số.",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
    }
  ];

  return (
    <section id="team" className="py-16 bg-gray-50 dark:bg-slate-900/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Đội ngũ chuyên gia
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-400">
            Những chuyên gia hàng đầu với kinh nghiệm quốc tế và hiểu biết sâu sắc về thị trường Việt Nam
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white dark:bg-slate-900/40 dark:border dark:border-slate-800/60 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6 text-center">
                <Image
                  width={1200}
                  height={800}
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                  {member.position}
                </p>
                <p className="text-gray-600 dark:text-slate-400 text-sm">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
