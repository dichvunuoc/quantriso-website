import { About } from "@/components/he-sinh-thai/dao-tao/About";
import { Contact } from "@/components/he-sinh-thai/dao-tao/Contact";
import { Hero } from "@/components/he-sinh-thai/dao-tao/Hero";
import { News } from "@/components/he-sinh-thai/dao-tao/News";
import { Programs } from "@/components/he-sinh-thai/dao-tao/Programs";



const Home = () => {
  return (
    <div className="min-h-screen">
        <Hero />
        <About />
        <Programs />
        <News />
        <Contact />
    </div>
  );
};

export default Home;
