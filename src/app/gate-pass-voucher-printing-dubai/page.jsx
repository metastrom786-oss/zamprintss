
import Image from "next/image";

import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import onecolor from "@/assets/images/voucher/gatepass3.jpg";
import twocolor from "@/assets/images/voucher/twocolor-1-1.jpg"
import onetwocolor from "@/assets/images/voucher/gatepass4.jpg"
import twoonecolor from "@/assets/images/voucher/twocolor-1-2.jpg"

export const metadata = {
  title: "Gate Pass Voucher Printing in Dubai | ZamPrint",
  description: "Order gate pass voucher printing in Dubai from ZamPrint. Choose one color and two color gate pass vouchers for security, offices and warehouses.",
  keywords: [
    "gate pass voucher printing Dubai",
    "gate pass printing Dubai",
    "custom gate pass Dubai",
    "voucher printing Dubai",
    "gate pass book printing Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/gate-pass-voucher-printing-dubai",
  },
  openGraph: {
    title: "Gate Pass Voucher Printing in Dubai | ZamPrint",
    description: "Order gate pass voucher printing in Dubai from ZamPrint. Choose one color and two color gate pass vouchers for security, offices and warehouses.",
    url: "https://zamprint.net/gate-pass-voucher-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gate Pass Voucher Printing in Dubai | ZamPrint",
    description: "Order gate pass voucher printing in Dubai from ZamPrint. Choose one color and two color gate pass vouchers for security, offices and warehouses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const gatePassTypes = [
  {
      title: "One Color Printing 1+1",
  image: onecolor,
  description:
    "One color 1+1 voucher printing in Dubai for organized business transactions and records.",
  },
  {
      title: "Two Color Printing 1+1",
  image: twocolor,
  description:
    "Two color 1+1 voucher printing in Dubai for organized business transactions and records.",
  },
  {
    title: "One Color Printing 1+2",
  image: onetwocolor,
  description:
    "One color 1+2 voucher printing in Dubai for organized business transactions and records.",
  },
  {
   title: "Two Color Printing 1+2",
  image: twoonecolor,
  description:
    "Two color 1+2 voucher printing in Dubai for organized business transactions and records.",
  },
];

const benefits = [
  "Professional and organized layouts",
  "Custom company branding and details",
  "Clear fields for entry and exit records",
  "Suitable for offices, warehouses and factories",
  "Different formats for business requirements",
  "Convenient ordering through WhatsApp",
];

const faqs = [
  {
    question: "What types of gate passes do you print?",
    answer:
      "ZamPrint offers standard, material, vehicle and customized gate pass printing options for different business requirements.",
  },
  {
    question: "Can I add my company logo to gate passes?",
    answer:
      "Yes. You can share your company logo and preferred details so your gate passes can be customized to match your business identity.",
  },
  {
    question: "Can gate passes include serial numbers and multiple fields?",
    answer:
      "Yes. You can discuss your required fields, numbering and layout with our team when placing your order.",
  },
  {
    question: "How can I order gate pass printing in Dubai?",
    answer:
      "Contact ZamPrint on WhatsApp and share your required design, size, quantity and printing details. Our team will assist you with your order.",
  },
];

export default function GatePassVoucherPage() {
  const whatsappLink =
    "https://wa.me/971551837995?text=" +
    encodeURIComponent(
      "Hello ZamPrint! I am interested in Gate Pass Printing. Please share the details."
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
                Gate Pass
                <span className="block text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Keep your business entry and exit records organized with
                professionally printed gate passes. ZamPrint offers
                customized gate pass printing solutions for offices,
                warehouses and businesses.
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
                  href="#gate-pass-types"
                  className="rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#071B3A]"
                >
                  Explore Gate Pass Types
                </a>
              </div>
            </div>

            {/* GATE PASS MOCKUP */}
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-2xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-sm">
                <div className="mx-auto max-w-sm rotate-[-3deg] rounded-xl bg-white p-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b-2 border-[#071B3A] pb-4">
                    <div>
                      <h3 className="text-xl font-black tracking-tight text-[#071B3A]">
                        ZAMPRINT
                      </h3>
                      <p className="mt-1 text-[9px] font-semibold tracking-widest text-slate-500">
                        BUSINESS DOCUMENTS
                      </p>
                    </div>

                    <div className="rounded-md bg-[#0875E8] px-3 py-2 text-xs font-bold text-white">
                      GATE PASS
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#071B3A]">
                      GATE PASS NO.
                    </span>
                    <span className="text-sm font-bold text-[#0875E8]">
                      GP-000125
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      "Date",
                      "Name / Company",
                      "Purpose",
                      "Material Details",
                      "Authorized By",
                    ].map((field) => (
                      <div key={field}>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          {field}
                        </p>
                        <div className="mt-2 h-6 border-b border-dashed border-slate-300" />
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 grid grid-cols-2 gap-5">
                    <div>
                      <div className="h-8 border-b border-slate-400" />
                      <p className="mt-2 text-[9px] font-semibold text-slate-500">
                        SECURITY SIGNATURE
                      </p>
                    </div>

                    <div>
                      <div className="h-8 border-b border-slate-400" />
                      <p className="mt-2 text-[9px] font-semibold text-slate-500">
                        AUTHORIZED SIGNATURE
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 h-1 rounded-full bg-[#08B9ED]" />
                </div>

                <p className="mt-7 text-center text-xs font-semibold tracking-[2px] text-slate-200">
                  PROFESSIONAL GATE PASS PRINTING BY ZAMPRINT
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
              Professional Gate Pass Printing Services in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 leading-8 text-slate-600">
              Gate passes help businesses maintain organized records of
              visitors, vehicles and material movement. At ZamPrint, we
              provide customized gate pass printing solutions designed
              around your company's requirements, helping you manage
              everyday business operations with clear and professional
              printed documents.
            </p>
          </div>
        </section>

        {/* GATE PASS TYPES */}
        <section
          id="gate-pass-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Explore Our Gate Pass Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                Choose from different gate pass formats designed for
                visitors, vehicles, materials and everyday business use.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {gatePassTypes.map((item) => (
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

        {/* BENEFITS */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              The ZamPrint Advantage
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Why Choose ZamPrint for Gate Pass Printing?
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 leading-8 text-slate-600">
              Every business has different requirements for managing
              entry, exit and material records. ZamPrint helps you create
              professional gate passes with customized layouts and
              company details to support your daily operations.
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
            <h3 className="text-2xl font-bold">
              The ZamPrint Difference
            </h3>

            <p className="mt-3 text-sm leading-7 text-blue-100">
              Practical and customized printing solutions for your
              business documentation needs.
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
              Need Professional Gate Pass Printing?
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Contact ZamPrint to discuss your gate pass printing
              requirements and get a customized quote for your business.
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
