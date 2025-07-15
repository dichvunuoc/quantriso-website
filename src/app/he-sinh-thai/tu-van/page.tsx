import About from "@/components/he-sinh-thai/tu-van/About";
import Awards from "@/components/he-sinh-thai/tu-van/Awards";
import Contact from "@/components/he-sinh-thai/tu-van/Contact";
import Credentials from "@/components/he-sinh-thai/tu-van/Credentials";
import Hero from "@/components/he-sinh-thai/tu-van/Hero";
import Partners from "@/components/he-sinh-thai/tu-van/Partners";
import ProcessDiagram from "@/components/he-sinh-thai/tu-van/ProcessDiagram";
import Publications from "@/components/he-sinh-thai/tu-van/Publications";
import Services from "@/components/he-sinh-thai/tu-van/Services";
import Statistics from "@/components/he-sinh-thai/tu-van/Statistics";
import Team from "@/components/he-sinh-thai/tu-van/Team";


const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <ProcessDiagram />
      <Credentials />
      <Statistics />
      <Team />
      <Awards />
      <Partners />
      <Publications />
      <Contact />
    </div>
  );
};

export default Index;