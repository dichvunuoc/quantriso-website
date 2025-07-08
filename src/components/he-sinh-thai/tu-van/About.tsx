const About = () => {
  return (
<section style={{backgroundColor: "rgb(0 48 87 / 0.3)", paddingTop: "4rem", paddingBottom: "4rem"}}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p style={{color: "rgb(0 71 133)", fontSize: "1.125rem", lineHeight: "1.75", marginBottom: "1rem"}}>
            <strong style={{color: "rgb(0 71 133)", fontWeight: "600"}}>QTS Consulting</strong> 
            {" "}(gọi tắt là "{" "}
            <strong style={{color: "rgb(0 71 133)", fontWeight: "600"}}>QTS Consulting</strong>
            "), một đơn vị thành viên của Quantriso, là một tổ chức chuyên cung cấp
          </p>
          
          <p style={{color: "rgb(0 71 133)", fontSize: "1.125rem", lineHeight: "1.75", marginTop: "1rem"}}>
            các giải pháp tư vấn quản lý cho cộng đồng doanh nghiệp đang hoạt động tại Việt Nam. 
            Với sự hợp tác cùng các đối tác toàn cầu chuyên sâu
          </p>
          
          <p style={{color: "rgb(0 71 133)", fontSize: "1.125rem", lineHeight: "1.75", marginTop: "1rem"}}>
            về các lĩnh vực quản trị là{" "}
            <a href="#" style={{color: "rgb(0 71 133)", fontWeight: "600", transition: "color 0.3s"}}>
              FranklinCovey (FC)
            </a>
            ,{" "}
            <a href="#" style={{color: "rgb(0 71 133)", fontWeight: "600", transition: "color 0.3s"}}>
              Balanced Scorecard Vietnam (BSV)
            </a>
            ,{" "}
            <a href="#" style={{color: "rgb(0 71 133)", fontWeight: "600", transition: "color 0.3s"}}>
              Hogan Assessments
            </a>
            {" "}và{" "}
            <a href="#" style={{color: "rgb(0 71 133)", fontWeight: "600", transition: "color 0.3s"}}>
              Society for Human Resource Management (SHRM)
            </a>
            ,
          </p>
          
          <p style={{color: "rgb(0 71 133)", fontSize: "1.125rem", lineHeight: "1.75", marginTop: "1rem"}}>
            những giải pháp tư vấn của QTS Consulting là sự kết tinh giữa tinh hoa quản trị thế giới 
            <span style={{color: "rgb(0 71 133)", fontWeight: "600"}}>"vốn đã được chuẩn hóa trên phạm vi toàn cầu"</span>
          </p>
          
          <p style={{color: "rgb(0 71 133)", fontSize: "1.125rem", lineHeight: "1.75", marginTop: "1rem"}}>
            với <span style={{color: "rgb(0 71 133)", fontWeight: "600"}}>"sự am tường về môi trường kinh doanh đặc thù ở Việt Nam"</span>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;