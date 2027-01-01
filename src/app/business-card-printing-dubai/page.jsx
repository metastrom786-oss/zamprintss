import Image from "next/image";

import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import matteimg from "@/assets/images/busniss card/business-card-matte.jpg";
import glossy from "@/assets/images/busniss card/business-card-glossy.jpg";
import premium from "@/assets/images/busniss card/business-card-premium.jpg";
import valvet from "@/assets/images/busniss card/businesscardvalvet.jpg";

export const metadata = {
  title: "Business Card Printing in Dubai | ZamPrint",
  description: "Get professional business card printing in Dubai from ZamPrint. Choose premium, matte, glossy and velvet business cards for your brand and business.",
  keywords: [
    "business card printing dubai",
    "custom business card printing Dubai",
    "business cards Dubai",
    "premium business cards Dubai",
    "business card printing services Dubai",
    "cheap business card printing Dubai",
    "visiting card printing Dubai",
    "visiting card printing",
    "business cards printing Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/business-card-printing-dubai",
  },
  openGraph: {
    title: "Business Card Printing in Dubai | ZamPrint",
    description: "Get professional business card printing in Dubai from ZamPrint. Choose premium, matte, glossy and velvet business cards for your brand and business.",
    url: "https://zamprint.net/business-card-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Card Printing in Dubai | ZamPrint",
    description: "Get professional business card printing in Dubai from ZamPrint. Choose premium, matte, glossy and velvet business cards for your brand and business.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const cardTypes = [
  {
    title: "Matte Business Cards",
    image: matteimg,
    description:
      "A smooth, elegant finish that gives your business cards a clean and professional appearance.",
  },
  {
    title: "Glossy Business Cards",
    image: glossy,
    description:
      "A shiny finish that makes your colors stand out and creates an eye-catching impression.",
  },
  {
    title: "Normal Business Cards",
  image: premium,
  description:
     "Affordable normal business cards in Dubai with quality printing and a clean, professional finish.",
  },
  {
     title: "Velvet Soft Touch Business Cards",
  image: valvet,
  description:
    "Luxury velvet soft touch business cards in Dubai with a smooth finish and elegant appearance.",
  },
];

const benefits = [
  "Professional designs that represent your brand",
  "High-quality printing and finishing",
  "Customizable designs to match your identity",
  "Ideal for meetings, networking and business events",
  "Suitable for individuals and corporate businesses",
  "Convenient ordering through WhatsApp",
];

const faqs = [
  {
    question: "What types of business cards do you offer?",
    answer:
      "ZamPrint offers matte, glossy, premium and customized business card printing options to suit different business needs.",
  },
  {
    question: "Can I print my own business card design?",
    answer:
      "Yes. You can share your design with us, and our team can help you with your printing requirements.",
  },
  {
    question: "Can I order business cards in bulk?",
    answer:
      "Yes. We can assist with business card orders for individuals, small businesses and corporate teams. Contact us for your requirements.",
  },
  {
    question: "Do you provide business card printing in Dubai?",
    answer:
      "Yes. ZamPrint provides business card printing services in Dubai, UAE.",
  },
];

export default function BusinessCardPage() {
  const whatsappLink =
    "https://wa.me/971551837995?text=" +
    encodeURIComponent(
      "Hello ZamPrint! I am interested in Business Card Printing. Please share the details."
    );

  return (
    <>
      <Header />
      <Navbar />

      <main className="min-h-screen bg-white text-[#071B3A]">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A]">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#0875E8]/20 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#08B9ED]">
                Professional Printing Solutions
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
                Business Card
                <span className="block text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Make every introduction count with professionally printed
                business cards. ZamPrint creates customized business cards
                that help your brand stand out.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#card-types"
                  className="rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#071B3A]"
                >
                  Explore Card Types
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-2xl" />

              <div className="relative flex min-h-[320px] items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <div className="w-full max-w-sm rotate-[-7deg] rounded-xl bg-white p-8 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-black tracking-tight text-[#071B3A]">
                      ZAMPRINT
                    </span>
                    <span className="h-3 w-3 rounded-full bg-[#08B9ED]" />
                  </div>

                  <div className="mt-14">
                    <div className="text-2xl font-bold text-[#071B3A]">
                      Your Name
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#0875E8]">
                      Business Professional
                    </div>
                  </div>

                  <div className="mt-8 space-y-2 text-xs text-slate-500">
                    <p>info@zamprint.net</p>
                    <p>+971 55 183 7995</p>
                    <p>Dubai, United Arab Emirates</p>
                  </div>

                  <div className="mt-7 h-1 w-16 rounded-full bg-[#08B9ED]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Business Printing Solutions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Professional Business Card Printing Services in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 leading-8 text-slate-600">
              A business card is more than just contact information. It is
              an important part of your brand identity. At ZamPrint, we
              provide customized business card printing solutions designed
              to help individuals and businesses present themselves
              professionally.
            </p>
          </div>
        </section>

        {/* BUSINESS CARD TYPES */}
        <section id="card-types" className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Explore Our Business Card Types
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                Choose from a range of professional business card styles
                designed to make your brand memorable.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {cardTypes.map((item) => (
                <div
                  key={item.title}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={`${item.title} printing in Dubai`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 h-1 w-12 rounded-full bg-[#08B9ED] transition-all duration-300 group-hover:w-20" />

                    <h3 className="text-xl font-bold text-[#071B3A]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE ZAMPRINT */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              The ZamPrint Advantage
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Why Choose ZamPrint for Business Cards?
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 leading-8 text-slate-600">
              We understand that your business card represents your brand.
              Our goal is to help you create a professional impression
              through customized printing solutions. From everyday
              business cards to premium finishes, we help you find an
              option that suits your needs.
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
            <h3 className="text-2xl font-bold">
              The ZamPrint Difference
            </h3>

            <p className="mt-3 text-sm leading-7 text-blue-100">
              Business card printing solutions designed around your brand
              and business requirements.
            </p>

            <div className="mt-7 space-y-5">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-bold text-[#071B3A]">
                    ✓
                  </span>

                  <p className="text-sm leading-7 text-white">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Got Questions?
              </span>

              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#071B3A]">
                    {faq.question}

                    <span className="text-xl text-[#0875E8] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL WHATSAPP CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-center">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-white md:text-4xl">
              Ready to Print Your Business Cards?
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Contact ZamPrint today to discuss your business card printing
              requirements and get a customized quote.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-lg bg-[#0875E8] px-8 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
            >
              Order on WhatsApp →
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}