
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import onecolor from "@/assets/images/voucher/delivery.jpg";
import twocolor from "@/assets/images/voucher/twocolor-1-1.jpg"
import onetwocolor from "@/assets/images/voucher/onecolor-1-2.jpg"
import twoonecolor from "@/assets/images/voucher/twocolor-1-2.jpg"

export const metadata = {
  title: "Delivery Voucher Printing in Dubai | ZamPrint",
  description: "Order delivery voucher printing in Dubai from ZamPrint. Choose one color and two color delivery vouchers for your business deliveries and records.",
  keywords: [
    "delivery voucher printing Dubai",
    "voucher printing Dubai",
    "custom delivery vouchers Dubai",
    "delivery note printing Dubai",
    "business voucher printing Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/delivery-voucher-printing-dubai",
  },
  openGraph: {
    title: "Delivery Voucher Printing in Dubai | ZamPrint",
    description: "Order delivery voucher printing in Dubai from ZamPrint. Choose one color and two color delivery vouchers for your business deliveries and records.",
    url: "https://zamprint.net/delivery-voucher-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Delivery Voucher Printing in Dubai | ZamPrint",
    description: "Order delivery voucher printing in Dubai from ZamPrint. Choose one color and two color delivery vouchers for your business deliveries and records.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const voucherTypes = [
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
  "Professional and clean voucher layouts",
  "Custom company logo and branding",
  "Clear space for delivery and customer details",
  "Quality paper and reliable printing",
  "Suitable for daily business operations",
  "Custom sizes and printing requirements",
];

const faqs = [
  {
    question: "What is a delivery voucher?",
    answer:
      "A delivery voucher is a business document used to record goods or products delivered to a customer, company or destination. It helps maintain clear delivery records.",
  },
  {
    question: "Can I print delivery vouchers with my company logo?",
    answer:
      "Yes. We can customize your delivery vouchers with your company logo, business name, contact details and preferred design.",
  },
  {
    question: "Can I choose the size and layout?",
    answer:
      "Yes. Delivery vouchers can be customized according to your preferred size, layout and business requirements.",
  },
  {
    question: "How can I order delivery vouchers in Dubai?",
    answer:
      "Contact ZamPrint through WhatsApp with your requirements. Our team can help you discuss the design, quantity and printing details.",
  },
];

export default function DeliveryVoucherPrintingPage() {
  const whatsappMessage = encodeURIComponent(
    "Hello ZamPrint, I am interested in Delivery Voucher Printing in Dubai. Please share the details."
  );

  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A]">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0875E8]/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#0875E8]/20 px-5 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                Delivery Voucher
                <span className="block text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Keep your business deliveries organized with professionally
                printed delivery vouchers. ZamPrint offers customized voucher
                printing with your company branding and business details.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/971551837995?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#voucher-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:bg-white/10"
                >
                  Explore Voucher Types
                </a>
              </div>
            </div>

            {/* DELIVERY VOUCHER MOCKUP */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-5 rounded-3xl bg-[#0875E8]/20 blur-2xl" />

              <div className="relative rotate-2 rounded-2xl bg-white p-5 shadow-2xl transition duration-500 hover:rotate-0 sm:p-8">
                <div className="border-b-2 border-[#071B3A] pb-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-black tracking-wide text-[#071B3A]">
                        ZAMPRINT
                      </h3>
                      <p className="mt-1 text-[10px] font-semibold tracking-[2px] text-slate-500">
                        PRINTING SOLUTIONS
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#071B3A] px-3 py-2 text-center text-white">
                      <p className="text-[9px] font-bold tracking-wider">
                        DELIVERY
                      </p>
                      <p className="text-sm font-extrabold">VOUCHER</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex justify-between text-xs text-slate-600">
                  <p>
                    Voucher No.
                    <span className="ml-2 font-bold text-[#071B3A]">
                      DV-00125
                    </span>
                  </p>
                  <p>
                    Date:
                    <span className="ml-2 font-bold text-[#071B3A]">
                      20/11/2026
                    </span>
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="h-9 rounded-md border border-slate-200 px-3 py-2 text-[10px] text-slate-400">
                    Customer Name:
                  </div>
                  <div className="h-9 rounded-md border border-slate-200 px-3 py-2 text-[10px] text-slate-400">
                    Delivery Address:
                  </div>
                </div>

                <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
                  <div className="grid grid-cols-3 bg-[#071B3A] p-3 text-[10px] font-bold text-white">
                    <span>Description</span>
                    <span className="text-center">Quantity</span>
                    <span className="text-right">Remarks</span>
                  </div>
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="grid grid-cols-3 border-t border-slate-200 p-3 text-[10px] text-slate-400"
                    >
                      <span>Product / Item</span>
                      <span className="text-center">_____</span>
                      <span className="text-right">________</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-2 gap-5">
                  <div className="border-t border-slate-300 pt-2 text-[10px] text-slate-500">
                    Delivered By
                  </div>
                  <div className="border-t border-slate-300 pt-2 text-[10px] text-slate-500">
                    Received By
                  </div>
                </div>

                <div className="mt-6 rounded-lg bg-[#F4F8FC] p-3 text-center text-[10px] font-bold tracking-wider text-[#0875E8]">
                  THANK YOU FOR YOUR BUSINESS
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 rounded-xl bg-[#08B9ED] px-5 py-3 font-bold text-[#071B3A] shadow-xl">
                Custom Printing
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Business Printing Solutions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Professional Delivery Voucher Printing in Dubai
            </h2>

            <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Delivery vouchers help businesses maintain organized records
              of products and goods sent to customers or other destinations.
              A professionally designed voucher makes it easier to record
              delivery information, quantities and receiving confirmation.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              At ZamPrint, we provide customized delivery voucher printing
              in Dubai to match your business identity. Choose your preferred
              design, size and printing requirements to create vouchers that
              work for your everyday operations.
            </p>
          </div>
        </section>

        {/* VOUCHER CARDS */}
        <section
          id="voucher-types"
          className="bg-[#F4F8FC] px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Our Delivery Voucher Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Explore different delivery voucher options and choose a
                professional format that suits your business documentation
                and delivery management needs.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {voucherTypes.map((item) => (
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
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                The ZamPrint Advantage
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
                Delivery Vouchers Designed for Your Business
              </h2>

              <div className="mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-7 leading-8 text-slate-600">
                Your business documents represent your company every day.
                Professionally printed delivery vouchers help keep your
                delivery records clear, organized and consistent with
                your brand identity.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                ZamPrint focuses on practical designs and customized
                printing solutions to support your business documentation.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-2xl md:p-10">
              <h3 className="text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <p className="mt-3 leading-7 text-blue-100">
                Make your everyday business documentation more professional.
              </p>

              <div className="mt-8 space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] font-bold text-[#071B3A]">
                      ✓
                    </span>
                    <p className="pt-0.5 text-sm leading-6 text-white">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="bg-[#F4F8FC] px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Got Questions?
              </span>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="space-y-5">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#071B3A] marker:hidden">
                    <span>{faq.question}</span>
                    <span className="text-2xl text-[#0875E8] transition-transform duration-300 group-open:rotate-45">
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
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-center md:py-24">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/30 blur-3xl" />
          <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Need Professional Delivery Vouchers for Your Business?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Get in touch with ZamPrint to discuss your delivery voucher
              printing requirements. Let's create professional business
              documents that match your brand.
            </p>

            <a
              href={`https://wa.me/971551837995?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center justify-center rounded-lg bg-[#0875E8] px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#08B9ED]"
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
