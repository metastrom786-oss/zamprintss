
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Services from "@/components/Services";
import FAQs from "@/components/FAQs";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Printing Services in Dubai | ZamPrint",
  description: "Looking for professional printing services in Dubai? ZamPrint offers business cards, flyers, stickers, stamps, T-shirts and custom printing solutions.",
  keywords: [
    "printing services in dubai",
    "printing company in Dubai",
    "digital printing Dubai",
    "custom printing services Dubai",
    "online printing Dubai",
    "printing shop in Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/",
  },
  openGraph: {
    title: "Printing Services in Dubai | ZamPrint",
    description: "Looking for professional printing services in Dubai? ZamPrint offers business cards, flyers, stickers, stamps, T-shirts and custom printing solutions.",
    url: "https://zamprint.net/",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Printing Services in Dubai | ZamPrint",
    description: "Looking for professional printing services in Dubai? ZamPrint offers business cards, flyers, stickers, stamps, T-shirts and custom printing solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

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
