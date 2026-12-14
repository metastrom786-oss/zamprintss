
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import standard from "@/assets/images/table flag/12-9.jpg";
import desk from "@/assets/images/table flag/6-8.jpg";
import promotional from "@/assets/images/table flag/V-2-2.png";
import custom from "@/assets/images/table flag/V-3-2.png";

export const metadata = {
  title: "Table Flag Printing in Dubai | ZamPrint",
  description: "Get table flag printing in Dubai from ZamPrint. Choose standard, desk and custom table flags for offices, conferences and events.",
  keywords: [
    "table flag printing Dubai",
    "custom table flags Dubai",
    "desk flags Dubai",
    "conference table flags Dubai",
    "table flags Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/table-flag-printing-dubai",
  },
  openGraph: {
    title: "Table Flag Printing in Dubai | ZamPrint",
    description: "Get table flag printing in Dubai from ZamPrint. Choose standard, desk and custom table flags for offices, conferences and events.",
    url: "https://zamprint.net/table-flag-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Table Flag Printing in Dubai | ZamPrint",
    description: "Get table flag printing in Dubai from ZamPrint. Choose standard, desk and custom table flags for offices, conferences and events.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const flagTypes = [
  {
    title: "Standard Table Flags",
    description:
      "Professional table flags for offices, reception desks, conferences and business environments.",
    image: standard,
  },
  {
    title: "Desk Table Flags",
    description:
      "Compact desk flags designed to display company branding, country flags and organisational identity.",
    image: desk,
  },
  {
    title: "Promotional Table Flags",
    description:
      "Attractive promotional table flags for exhibitions, corporate events, trade shows and marketing displays.",
    image: promotional,
  },
  {
    title: "Custom Table Flags",
    description:
      "Custom printed table flags featuring your preferred artwork, logo, colours and branding.",
    image: custom,
  },
];

const benefits = [
  "Custom printed designs with your business branding",
  "Suitable for offices, meetings and exhibitions",
  "Attractive displays for desks and reception areas",
  "Different designs to match your requirements",
  "Professional printing with attention to detail",
  "Reliable printing solutions from ZamPrint",
];

const faqs = [
  {
    question: "What are table flags used for?",
    answer:
      "Table flags are small decorative and promotional flags displayed on desks, reception counters, conference tables and exhibition stands. They can represent countries, organisations or business brands.",
  },
  {
    question: "Can I print my company logo on table flags?",
    answer:
      "Yes, we can print your company logo, brand colours, custom artwork or promotional message on table flags according to your requirements.",
  },
  {
    question: "Are custom table flags available?",
    answer:
      "Yes, you can request custom table flags with your preferred design, flag dimensions and branding requirements.",
  },
  {
    question: "Where can table flags be displayed?",
    answer:
      "Table flags are suitable for office desks, reception counters, conference rooms, corporate meetings, exhibitions, trade shows and promotional events.",
  },
];

export default function TableFlagPrintingPage() {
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
                Table Flag Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Give your office and business displays a professional touch
                with custom printed table flags from ZamPrint. Ideal for
                reception desks, corporate meetings, conferences and
                exhibitions.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20a%20quote%20for%20table%20flag%20printing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-6 py-3 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#flag-types"
                  className="rounded-lg border border-white/30 px-6 py-3 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Flag Types
                </a>
              </div>
            </div>

            {/* COMPACT TABLE FLAG MOCKUP */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-xl bg-slate-100 p-5">
                  <div className="relative mx-auto flex h-64 max-w-xs items-center justify-center">
                    {/* Flag Pole */}
                    <div className="absolute bottom-12 left-1/2 h-32 w-1.5 -translate-x-1/2 rounded-full bg-slate-500 shadow-md" />

                    {/* Flag */}
                    <div className="absolute left-1/2 top-12 flex h-16 w-28 -translate-x-1/2 items-center justify-center rounded-r-md bg-gradient-to-br from-[#0875E8] to-[#071B3A] shadow-lg">
                      <div className="text-center">
                        <div className="text-lg font-black tracking-wide text-white">
                          ZAM
                        </div>
                        <div className="mt-1 text-[8px] font-bold tracking-widest text-cyan-200">
                          PRINT
                        </div>
                      </div>
                    </div>

                    {/* Base */}
                    <div className="absolute bottom-7 left-1/2 h-6 w-20 -translate-x-1/2 rounded-full border-b-4 border-slate-400 bg-gradient-to-b from-slate-200 to-slate-400 shadow-md" />

                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-[10px] font-bold tracking-widest text-slate-500">
                      CUSTOM TABLE FLAG
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-sm font-semibold text-slate-200">
                  Professional Custom Table Flags
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#0875E8]">
              Table Flag Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Professional Table Flags for Offices and Events
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 text-base leading-8 text-slate-600">
              Make your business and event displays more professional with
              custom table flags from ZamPrint. These compact flags are an
              excellent way to represent your company, display country flags
              and promote your brand at offices, conferences and exhibitions.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need branded desk flags, corporate table displays
              or custom promotional flags, we offer printing solutions to
              match your requirements in Dubai.
            </p>
          </div>
        </section>

        {/* FLAG TYPES */}
        <section id="flag-types" className="bg-[#F4F8FC] px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Our Table Flag Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-5 leading-8 text-slate-600">
                Explore our range of table flags for offices, conferences,
                exhibitions and promotional displays. Choose a design that
                represents your brand and purpose.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {flagTypes.map((item, index) => (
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
                Why Choose ZamPrint for Table Flag Printing?
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Table flags are a simple yet effective way to represent your
                business and create a professional impression. At ZamPrint,
                we focus on quality printing and customised designs that
                suit your office, event and promotional needs.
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
              Get Custom Table Flags Printed for Your Business
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Make your office, conference or promotional display stand out
              with custom table flags from ZamPrint. Contact us today to
              discuss your requirements and get a quote.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20custom%20table%20flags."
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
