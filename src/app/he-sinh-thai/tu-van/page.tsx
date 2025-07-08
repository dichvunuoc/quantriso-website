import About from "@/components/he-sinh-thai/tu-van/About";
import ContactForm from "@/components/he-sinh-thai/tu-van/ContactForm";
import CustomerSuccess from "@/components/he-sinh-thai/tu-van/CustomerSuccess";
import Hero from "@/components/he-sinh-thai/tu-van/Hero";
import Partners from "@/components/he-sinh-thai/tu-van/Partners";
import Services from "@/components/he-sinh-thai/tu-van/Services";
import WhyChooseUs from "@/components/he-sinh-thai/tu-van/WhyChooseUs";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Partners />
      <CustomerSuccess />
      <ContactForm />
    </div>
  );
};

export default Home;
