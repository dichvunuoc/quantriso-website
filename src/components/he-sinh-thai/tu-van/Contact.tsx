
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-gray-50 dark:bg-slate-900/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Liên hệ với chúng tôi
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-400">
            Hãy để QTS Consulting đồng hành cùng doanh nghiệp của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">Địa chỉ</h3>
                <p className="text-gray-600 dark:text-slate-400">
                  Tòa C+ Office, tổ 28 P. Thành Thái <br/> Dịch Vọng, Cầu Giấy, Hà Nội 100000
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">Điện thoại</h3>
                <p className="text-gray-600 dark:text-slate-400">
                  Hotline: +84 981 325 335
                  <br />
                  Fax: +84 981 325 335
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">Email</h3>
                <p className="text-gray-600 dark:text-slate-400">
                  Tư vấn chung: info@quantriso.vn
                  <br />
                  Hợp tác kinh doanh: business@quantriso.vn
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">Giờ làm việc</h3>
                <p className="text-gray-600 dark:text-slate-400">
                  Thứ 2 - Thứ 6: 08:00 - 17:30
                  <br />
                  Thứ 7: 08:00 - 12:00 (theo lịch hẹn)
                  <br />
                  Chủ nhật: Nghỉ
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900/60 dark:border dark:border-slate-800/60 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-6">Gửi yêu cầu tư vấn</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                  Họ và tên *
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                  Tên công ty
                </label>
                <input
                  type="text"
                  id="company"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                  Số điện thoại *
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                  Nội dung tư vấn *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 dark:bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors font-medium"
              >
                Gửi yêu cầu
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
