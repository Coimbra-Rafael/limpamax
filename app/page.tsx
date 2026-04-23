import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="pt-[72px]">
        <Hero />
        <Services />
        <HowItWorks />
        <WhyUs />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
