import { Award, GraduationCap, Users, Target, BookOpen } from "lucide-react";

const Credentials = () => {
  const credentials = [
    {
      icon: <Award className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "FranklinCovey Certified",
      description: "Chứng nhận đào tạo lãnh đạo và hiệu quả cá nhân"
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "Balanced Scorecard Certified",
      description: "Chuyên gia triển khai BSC được chứng nhận"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "Hogan Certified",
      description: "Chứng nhận đánh giá và phát triển nhân tài"
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "SHRM Certified",
      description: "Chuyên gia quản trị nhân sự quốc tế"
    },
    {
      icon: <Award className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "ISO 9001:2015",
      description: "Hệ thống quản lý chất lượng được chứng nhận"
    },
    {
      icon: <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "Tư vấn viên cấp cao",
      description: "Đội ngũ tư vấn với kinh nghiệm 10+ năm"
    }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-slate-900/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Chứng nhận & Năng lực
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-400">
            Các chứng nhận và năng lực chuyên môn của QTS Consulting
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {credentials.map((credential, index) => (
            <div key={index} className="bg-white dark:bg-slate-900/40 dark:border dark:border-slate-800/60 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {credential.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-3">
                {credential.title}
              </h3>
              <p className="text-gray-600 dark:text-slate-400">
                {credential.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Credentials;
