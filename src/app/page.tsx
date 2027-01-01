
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
  description: "Printing services in Dubai by ZamPrint, your digital printing company for business cards, stickers, flags, signage, T-shirts and custom printing. Get a quote on WhatsApp.",
  keywords: [
    "printing services in Dubai",
    "digital printing services in Dubai",
    "printing company in Dubai",
    "printing companies in Dubai",
    "digital printing Dubai",
    "printing shop in Dubai",
    "printing Dubai",
    "custom printing services Dubai",
    "online printing Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/",
  },
  openGraph: {
    title: "Printing Services in Dubai | ZamPrint",
    description: "Printing services in Dubai by ZamPrint, your digital printing company for business cards, stickers, flags, signage, T-shirts and custom printing. Get a quote on WhatsApp.",
    url: "https://zamprint.net/",
    images: [{ url: "https://zamprint.net/Images/zamprint-logo.png", alt: "ZamPrint printing services in Dubai" }],
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Printing Services in Dubai | ZamPrint",
    description: "Printing services in Dubai by ZamPrint, your digital printing company for business cards, stickers, flags, signage, T-shirts and custom printing. Get a quote on WhatsApp.",
    images: ["https://zamprint.net/Images/zamprint-logo.png"],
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
