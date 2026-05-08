import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Method from "@/components/Method";
import WhyZynta from "@/components/WhyZynta";
import Backstage from "@/components/Backstage";
import Brands from "@/components/Brands";
import Media from "@/components/Media";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Method />
        <WhyZynta />
        <Backstage />
        <Brands />
        <Media />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
