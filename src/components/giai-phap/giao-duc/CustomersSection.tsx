const CustomersSection = () => {
  const customers = [
    "THACO", "VINAMILK", "SABECO", "HOA PHAT", "VINGROUP",
    "SAMSUNG", "CANIFA", "TH TRUE MILK", "MASAN", "FPT",
    "VIETTEL", "TAN HIEP PHAT", "DABACO", "DANAMECO", "SABECO",
    "TRAPHACO", "VINFAST", "SABECO", "HANEL", "BIDV"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            KHÁCH HÀNG TIÊU BIỂU <span className="text-blue-600">NGÀNH SẢN XUẤT</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {customers.map((customer, index) => (
            <div key={index} className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-bold text-gray-600 text-sm">{customer}</span>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            CÂU CHUYỆN THÀNH CÔNG
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((story, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200"></div>
                <div className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Chuyển đổi số sản xuất với Quản trị số</h4>
                  <p className="text-gray-600 text-sm">Câu chuyện thành công nổi bật về chuyển đổi số và tối ưu vận hành doanh nghiệp.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomersSection;
