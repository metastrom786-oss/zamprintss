
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import standard from "@/assets/images/roll up baner/3.jpg";
import premium from "@/assets/images/roll up baner/4-9.jpg";
import double from "@/assets/images/roll up baner/5.jpg";
import custom from "@/assets/images/roll up baner/11-8.jpg";

export const metadata = {
  title: "Roll Up Banner Printing in Dubai | ZamPrint",
  description: "Get roll up banner printing in Dubai from ZamPrint. Choose standard, premium and custom roll up banners for events, exhibitions and shops.",
  keywords: [
    "roll up banner printing Dubai",
    "custom roll up banners Dubai",
    "rollup standee Dubai",
    "banner printing Dubai",
    "exhibition banners Dubai",
    "roll up printing Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/roll-up-banner-printing-dubai",
  },
  openGraph: {
    title: "Roll Up Banner Printing in Dubai | ZamPrint",
    description: "Get roll up banner printing in Dubai from ZamPrint. Choose standard, premium and custom roll up banners for events, exhibitions and shops.",
    url: "https://zamprint.net/roll-up-banner-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roll Up Banner Printing in Dubai | ZamPrint",
    description: "Get roll up banner printing in Dubai from ZamPrint. Choose standard, premium and custom roll up banners for events, exhibitions and shops.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const bannerTypes = [
  {
    title: "Standard Roll Up Banners",
    description:
      "Affordable and professional roll up banners for business promotions, exhibitions, retail displays and marketing events.",
    image: standard,
  },
  {
    title: "Premium Roll Up Banners",
    description:
      "High-quality roll up banner displays with an elegant appearance, suitable for professional presentations and corporate events.",
    image: premium,
  },
  {
    title: "Double-Sided Roll Up Banners",
    description:
      "Display your promotional message from both sides with double-sided roll up banners for exhibitions and high-traffic areas.",
    image: double,
  },
  {
    title: "Custom Roll Up Banners",
    description:
      "Custom printed roll up banners featuring your company logo, promotional graphics, brand colours and preferred design.",
    image: custom,
  },
];

const benefits = [
  "Custom printed designs with your business branding",
  "Suitable for exhibitions, events and retail promotions",
  "Professional displays for business presentations",
  "Different banner options to match your requirements",
  "Attractive graphics to highlight your promotional message",
  "Printing solutions from ZamPrint",
];

const faqs = [
  {
    question: "What is a roll up banner?",
    answer:
      "A roll up banner is a portable advertising display that uses a printed graphic attached to a retractable base. It can be rolled up for storage and extended when needed for exhibitions, events and promotions.",
  },
  {
    question: "Where can roll up banners be used?",
    answer:
      "Roll up banners are commonly used at exhibitions, trade shows, conferences, retail stores, reception areas, seminars and corporate events.",
  },
  {
    question: "Can I print my company branding on a roll up banner?",
    answer:
      "Yes, you can customise your roll up banner with your company logo, brand colours, promotional messages, product images and other artwork.",
  },
  {
    question: "Are double-sided roll up banners available?",
    answer:
      "Yes, double-sided roll up banner options can be requested for displays where promotional information needs to be visible from both directions.",
  },
];

export default function RollUpBannerPrintingPage() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A] text-white">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20 lg:px-8">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#0875E8]/20 px-4 py-2 text-xs font-bold tracking-widest text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl">
                Roll Up Banner Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Promote your business with professionally printed roll up
                banners from ZamPrint. Perfect for exhibitions, trade shows,
                corporate events, retail promotions and business presentations.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20a%20quote%20for%20roll%20up%20banner%20printing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-6 py-3 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#banner-types"
                  className="rounded-lg border border-white/30 px-6 py-3 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Banner Types
                </a>
              </div>
            </div>

            {/* COMPACT ROLL UP BANNER MOCKUP */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-xl bg-slate-100 p-5">
                  <div className="relative mx-auto flex h-64 max-w-xs items-center justify-center">
                    {/* Banner Graphic */}
                    <div className="absolute bottom-12 left-1/2 flex h-44 w-32 -translate-x-1/2 flex-col items-center rounded-t-sm bg-gradient-to-br from-[#0875E8] to-[#071B3A] px-3 py-5 shadow-xl">
                      <div className="mt-5 text-center">
                        <div className="text-2xl font-black tracking-wider text-white">
                          ZAM
                        </div>

                        <div className="mt-1 text-xs font-bold tracking-widest text-cyan-200">
                          PRINT
                        </div>

                        <div className="mx-auto mt-4 h-1 w-10 rounded-full bg-[#08B9ED]" />

                        <p className="mt-3 text-[9px] font-semibold leading-4 text-white">
                          PROFESSIONAL
                          <br />
                          PRINTING
                          <br />
                          SOLUTIONS
                        </p>
                      </div>
                    </div>

                    {/* Retractable Base */}
                    <div className="absolute bottom-9 left-1/2 h-5 w-36 -translate-x-1/2 rounded-md border-b-4 border-slate-500 bg-gradient-to-b from-slate-300 to-slate-500 shadow-lg" />

                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-[10px] font-bold tracking-widest text-slate-500">
                      ROLL UP BANNER
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-sm font-semibold text-slate-200">
                  Professional Custom Roll Up Banners
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#0875E8]">
              Roll Up Banner Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Professional Roll Up Banners for Business Promotion
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 text-base leading-8 text-slate-600">
              Make your business more visible with custom roll up banners
              printed by ZamPrint. These portable promotional displays are
              an effective way to showcase your brand, products and marketing
              messages at exhibitions, conferences, retail spaces and events.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need a standard display, premium finish,
              double-sided banner or a fully customised design, we offer
              printing solutions to match your promotional requirements
              in Dubai.
            </p>
          </div>
        </section>

        {/* BANNER TYPES */}
        <section id="banner-types" className="bg-[#F4F8FC] px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Our Roll Up Banner Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-5 leading-8 text-slate-600">
                Explore our roll up banner printing options and choose a
                suitable display for your business, exhibition, event or
                promotional campaign.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {bannerTypes.map((item, index) => (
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
        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-[#0875E8]">
                The ZamPrint Advantage
              </span>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Why Choose ZamPrint for Roll Up Banner Printing?
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                A well-designed roll up banner helps your business communicate
                its message clearly and professionally. At ZamPrint, we focus
                on customised printing solutions that help your brand stand
                out at exhibitions, events and promotional spaces.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl">
              <h3 className="text-2xl font-bold">
                The ZamPrint Difference
              </h3>

              <div className="mt-7 space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-black text-[#071B3A]">
                      ✓
                    </span>

                    <p className="text-sm leading-7 text-slate-100">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F4F8FC] px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#0875E8]">
                Got Questions?
              </span>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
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

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-16 text-center text-white lg:px-8">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Get Custom Roll Up Banners Printed for Your Business
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Promote your business with professional roll up banners from
              ZamPrint. Contact us today to discuss your design and printing
              requirements and get a quote.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20custom%20roll%20up%20banners."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-lg bg-[#0875E8] px-8 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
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

