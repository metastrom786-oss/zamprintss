
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Services from "@/components/Services";
import FAQs from "@/components/FAQs";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Header />
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Services />
      <FAQs />
      <Footer />
      <WhatsAppButton />
      {/* Homepage content baad mein add karenge */}
     
    </main>
  );
}
