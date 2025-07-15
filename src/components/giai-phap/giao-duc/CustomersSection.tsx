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
            KHÁCH HÀNG TIÊU BIỂU <span className="text-blue-600">NGÀNH GIÁO DỤC</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {customers.map((customer, index) => (
            <div key={index} className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-bold text-gray-600 text-sm">{customer}</span>
            </div>
          ))}
        </div>

        {/* Có thể thêm các câu chuyện thành công thực tế của trường học tại đây */}
      </div>
    </section>
  );
};

export default CustomersSection;
