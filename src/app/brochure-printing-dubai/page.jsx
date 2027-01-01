
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import bifold from "@/assets/images/flayrs/8-14.jpg";
import trifold from "@/assets/images/flayrs/2-13.jpg";
import custom from "@/assets/images/flayrs/1-14.jpg";
import corporate from "@/assets/images/flayrs/corporate.jpg";

export const metadata = {
  title: "Brochure Printing in Dubai | Custom Brochures - ZamPrint",
  description: "Get professional brochure printing in Dubai from ZamPrint. Choose custom brochures for business marketing, product promotion, company profiles and events.",
  keywords: [
    "brochure printing Dubai",
    "custom brochure printing Dubai",
    "brochure printing services Dubai",
    "Bi-Fold Brochures printing Dubai",
    "business brochure printing Dubai",
    "promotional brochure printing Dubai",
    "Tri-Fold Brochures printing Dubai",
    "brochure printing in Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/brochure-printing-dubai",
  },
  openGraph: {
    title: "Brochure Printing in Dubai | Custom Brochures - ZamPrint",
    description: "Get professional brochure printing in Dubai from ZamPrint. Choose custom brochures for business marketing, product promotion, company profiles and events.",
    url: "https://zamprint.net/brochure-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brochure Printing in Dubai | Custom Brochures - ZamPrint",
    description: "Get professional brochure printing in Dubai from ZamPrint. Choose custom brochures for business marketing, product promotion, company profiles and events.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const brochureTypes = [
  {
    title: "Bi-Fold Brochures",
    description:
      "A classic folded brochure style, ideal for presenting your business, products and services.",
    image: bifold,
  },
  {
    title: "Tri-Fold Brochures",
    description:
      "A compact and organized format with multiple panels for sharing your business information.",
    image: trifold,
  },
  {
    title: "Corporate Brochures",
    description:
      "Present your company profile, services and brand identity with a professional brochure.",
    image: corporate,
  },
  {
    title: "Custom Brochures",
    description:
      "Customized brochure printing to match your brand, design preferences and marketing goals.",
    image: custom,
  },
];

const benefits = [
  "Professional printing presentation",
  "Custom designs for your brand",
  "Different folding styles and formats",
  "Ideal for company profiles and catalogs",
  "Perfect for marketing and promotions",
  "Personalized printing solutions",
];

const faqs = [
  {
    question: "What types of brochures can I print?",
    answer:
      "ZamPrint offers different brochure styles, including bi-fold, tri-fold, corporate and custom brochures for your business needs.",
  },
  {
    question: "Can I print brochures with my own design?",
    answer:
      "Yes, you can provide your own brochure artwork and design for printing. Contact our team to discuss your requirements.",
  },
  {
    question: "What are brochures commonly used for?",
    answer:
      "Brochures are commonly used for company profiles, product information, service presentations, marketing campaigns and promotional events.",
  },
  {
    question: "How can I order brochure printing?",
    answer:
      "Simply contact ZamPrint on WhatsApp and share your brochure size, quantity, design and printing requirements. Our team will assist you.",
  },
];

export default function BrochurePrintingPage() {
  const whatsappLink =
    "https://wa.me/971551837995?text=" +
    encodeURIComponent(
      "Hello ZamPrint! I am interested in brochure printing. Please share the details."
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
                Brochure Printing
                <span className="block text-[#08B9ED]">
                  in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Present your business with professionally printed brochures.
                Showcase your company, products and services with creative
                brochure printing solutions from ZamPrint.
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
                  href="#brochure-types"
                  className="rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#071B3A]"
                >
                  Explore Brochure Types
                </a>
              </div>
            </div>

            {/* BROCHURE MOCKUP */}
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-2xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rotate-[-4deg] overflow-hidden rounded-xl bg-white p-3 shadow-xl">
                    <div className="flex h-64 flex-col justify-between bg-gradient-to-br from-[#0875E8] to-[#08B9ED] p-5 text-white">
                      <span className="text-xs font-bold tracking-widest">
                        YOUR COMPANY
                      </span>

                      <div>
                        <h3 className="text-3xl font-black">BUILD</h3>
                        <h3 className="text-3xl font-black">YOUR</h3>
                        <h3 className="text-3xl font-black">FUTURE</h3>
                        <p className="mt-3 text-xs">
                          Ideas that make a difference.
                        </p>
                      </div>

                      <span className="text-xs font-bold">
                        COMPANY PROFILE
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 rotate-[4deg] overflow-hidden rounded-xl bg-white p-3 shadow-xl">
                    <div className="flex h-64 flex-col justify-between bg-gradient-to-br from-[#071B3A] to-[#174D85] p-5 text-white">
                      <span className="text-xs font-bold tracking-widest">
                        OUR SERVICES
                      </span>

                      <div>
                        <h3 className="text-2xl font-black">CREATIVE</h3>
                        <h3 className="text-2xl font-black text-[#08B9ED]">
                          SOLUTIONS
                        </h3>
                        <p className="mt-3 text-xs">
                          Discover what we can do for you.
                        </p>
                      </div>

                      <span className="text-xs font-bold">
                        MADE FOR YOUR BRAND
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-center text-sm font-semibold tracking-widest text-slate-200">
                  PROFESSIONAL BROCHURE PRINTING BY ZAMPRINT
                </p>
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
              Professional Brochure Printing Services in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 leading-8 text-slate-600">
              A well-designed brochure helps your business communicate
              professionally with customers. Whether you need a company
              profile, product catalog or promotional brochure, ZamPrint
              provides customized printing solutions to bring your ideas
              to life.
            </p>
          </div>
        </section>

        {/* BROCHURE TYPES */}
        <section
          id="brochure-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Explore Our Brochure Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                Discover brochure styles and formats to present your
                company, products and services in a professional way.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {brochureTypes.map((brochure) => (
                <div
                  key={brochure.title}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={brochure.image}
                      alt={`${brochure.title} printing in Dubai`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 h-1 w-12 rounded-full bg-[#08B9ED] transition-all duration-300 group-hover:w-20" />

                    <h3 className="text-xl font-bold text-[#071B3A]">
                      {brochure.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {brochure.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              The ZamPrint Advantage
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Give Your Business a Professional Identity
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 leading-8 text-slate-600">
              Make a lasting impression with brochures that communicate
              your brand message. From company profiles to promotional
              materials, we help turn your content into professional
              printed presentations.
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
            <h3 className="text-2xl font-bold">
              The ZamPrint Difference
            </h3>

            <p className="mt-3 text-sm leading-7 text-blue-100">
              Creative brochure printing solutions designed to present
              your business with confidence.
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
              Ready to Print Your Brochures?
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Share your brochure printing requirements with our team.
              Let's create professional printed materials for your business.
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
