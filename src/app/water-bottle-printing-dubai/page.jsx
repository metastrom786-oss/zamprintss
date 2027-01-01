
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import stainless from "@/assets/images/bottle/bottles8.jpg";
import metal from "@/assets/images/bottle/bottles3.jpg"
import plastic from "@/assets/images/bottle/bottles6.jpg"
import temperature from "@/assets/images/bottle/temp.jpg"

export const metadata = {
  title: "Water Bottle Printing in Dubai | ZamPrint",
  description: "Order custom water bottle printing in Dubai from ZamPrint. Choose stainless steel, metal and plastic printed bottles for branding and gifts.",
  keywords: [
    "water bottle printing Dubai",
    "custom water bottles Dubai",
    "printed bottles Dubai",
    "promotional bottles Dubai",
    "stainless steel bottles Dubai",
    "customized water bottles UAE",
  ],
  alternates: {
    canonical: "https://zamprint.net/water-bottle-printing-dubai",
  },
  openGraph: {
    title: "Water Bottle Printing in Dubai | ZamPrint",
    description: "Order custom water bottle printing in Dubai from ZamPrint. Choose stainless steel, metal and plastic printed bottles for branding and gifts.",
    url: "https://zamprint.net/water-bottle-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Water Bottle Printing in Dubai | ZamPrint",
    description: "Order custom water bottle printing in Dubai from ZamPrint. Choose stainless steel, metal and plastic printed bottles for branding and gifts.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const bottleTypes = [
  {
    title: "Stainless Steel Water Bottles",
    description:
      "Durable stainless steel bottles with custom branding, ideal for corporate gifts, employees and everyday use.",
    image: stainless,
  },
  {
     title: "Metal Bottles",
  description:
    "Metal bottles in Dubai with durable designs, ideal for daily use, corporate gifts and promotions.",
  image: metal,
  },
  {
    title: "Plastic Water Bottles",
    description:
      "Lightweight and convenient water bottles customised with your company logo, artwork or promotional design.",
    image: plastic,
  },
  {
     title: "Temperature Bottles",
  description:
    "Temperature bottles in Dubai that help keep drinks hot or cold, ideal for daily use and corporate gifts.",
  image: temperature,
  },
];

const benefits = [
  "Custom branding with company logos and designs",
  "Different bottle styles to suit your requirements",
  "Ideal for corporate gifts and promotional events",
  "Suitable for employees, customers and business partners",
  "Professional printing and attractive presentation",
  "Customisation options for personal and business use",
];

const faqs = [
  {
    question: "Can I print my company logo on water bottles?",
    answer:
      "Yes. We offer custom branded water bottles featuring company logos, brand colours and promotional artwork.",
  },
  {
    question: "Do you offer different types of water bottles?",
    answer:
      "Yes. You can enquire about different options, including stainless steel, sports and plastic water bottles.",
  },
  {
    question: "Can I order water bottles in bulk?",
    answer:
      "Yes. We can assist with bulk requirements for corporate gifting, promotional campaigns and business events.",
  },
  {
    question: "How can I get a quotation for custom water bottles?",
    answer:
      "Contact ZamPrint through WhatsApp and share your preferred bottle type, quantity and branding requirements. Our team will assist you with a quotation.",
  },
];

export default function WaterBottlePrintingPage() {
  const whatsappLink =
    "https://wa.me/971551837995?text=Hello%20ZamPrint,%20I%20want%20to%20enquire%20about%20custom%20water%20bottle%20printing%20in%20Dubai.";

  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 md:py-24">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#0875E8]/20 px-5 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Custom Water Bottle{" "}
                <span className="text-[#08B9ED]">Printing in Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Promote your brand with custom printed water bottles from
                ZamPrint. Personalise bottles with your company logo, artwork
                or custom design for corporate gifts, promotional events and
                everyday use.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#bottle-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Bottle Types
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative flex h-[340px] w-full max-w-[430px] items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm">
                <div className="absolute left-8 top-8 h-20 w-20 rounded-full bg-[#08B9ED]/20 blur-2xl" />

                <div className="relative flex flex-col items-center">
                  <div className="relative z-10 flex h-9 w-14 items-center justify-center rounded-t-lg border border-slate-300 bg-gradient-to-r from-slate-300 via-white to-slate-400">
                    <div className="h-3 w-7 rounded-sm bg-slate-400" />
                  </div>

                  <div className="relative flex h-48 w-28 items-center justify-center rounded-b-[28px] rounded-t-xl border border-slate-200 bg-gradient-to-r from-slate-300 via-white to-slate-300 shadow-2xl">
                    <div className="absolute left-3 top-5 h-32 w-2 rounded-full bg-white/80" />

                    <div className="relative z-10 text-center">
                      <span className="block text-2xl font-black tracking-tight text-[#071B3A]">
                        ZAM
                      </span>
                      <span className="mt-1 block text-xs font-bold tracking-[3px] text-[#0875E8]">
                        PRINT
                      </span>
                      <span className="mx-auto mt-3 block h-1 w-9 rounded-full bg-[#08B9ED]" />
                      <span className="mt-2 block text-[7px] font-semibold tracking-widest text-slate-500">
                        YOUR BRAND
                      </span>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-5 left-0 right-0 text-center text-sm font-semibold tracking-widest text-slate-300">
                  CUSTOM BRANDED BOTTLES
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Water Bottle Printing Dubai
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Make Your Brand Stand Out with Custom Water Bottles
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Custom printed water bottles are a practical way to promote your
              business while creating useful branded merchandise. ZamPrint
              offers personalised bottle printing options for companies,
              organisations, events and individuals in Dubai.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Add your company logo, brand colours or custom artwork to create
              bottles that represent your identity. Whether you need corporate
              gifts, promotional merchandise or personalised bottles, we can
              help you explore suitable options.
            </p>
          </div>
        </section>

        {/* BOTTLE TYPES */}
        <section id="bottle-types" className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Custom Water Bottle Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                Explore different bottle styles for corporate branding,
                promotional gifts and personal use.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {bottleTypes.map((item, index) => (
                <div
                  key={index}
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

        {/* BENEFITS */}
        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                The ZamPrint Advantage
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
                Why Choose ZamPrint for Water Bottle Printing?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                At ZamPrint, we help businesses create customised water
                bottles that make their brand more visible. From corporate
                gifting to promotional merchandise, we focus on options that
                suit your branding and requirements.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 shadow-xl md:p-10">
              <h3 className="mb-7 text-2xl font-bold text-white">
                The ZamPrint Difference
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-black text-[#071B3A]">
                      ✓
                    </span>

                    <p className="pt-0.5 text-sm leading-7 text-white">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Got Questions?
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#071B3A]">
                    {faq.question}
                    <span className="text-2xl text-[#0875E8] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-white md:text-4xl">
              Ready to Customise Your Water Bottles?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Contact ZamPrint for custom water bottle printing in Dubai.
              Share your branding requirements with our team and get started
              with your order.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex rounded-lg bg-[#0875E8] px-8 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
            >
              Contact Us on WhatsApp →
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
