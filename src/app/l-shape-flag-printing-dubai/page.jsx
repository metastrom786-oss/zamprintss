
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import small from "@/assets/images/flag/8-10.jpg";
import medium from "@/assets/images/flag/9-8.jpg";
import large from "@/assets/images/flag/10-8.jpg";
import custom from "@/assets/images/flag/3-9.jpg";

export const metadata = {
  title: "L Shape Flag Printing in Dubai | ZamPrint",
  description: "Order L shape flag printing in Dubai from ZamPrint. Choose small, medium, large and custom L shape flags for events, shops and promotions.",
  keywords: [
    "l shape flag printing Dubai",
    "custom l shape flags Dubai",
    "feather flags Dubai",
    "promotional flags Dubai",
    "l shape flags Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/l-shape-flag-printing-dubai",
  },
  openGraph: {
    title: "L Shape Flag Printing in Dubai | ZamPrint",
    description: "Order L shape flag printing in Dubai from ZamPrint. Choose small, medium, large and custom L shape flags for events, shops and promotions.",
    url: "https://zamprint.net/l-shape-flag-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "L Shape Flag Printing in Dubai | ZamPrint",
    description: "Order L shape flag printing in Dubai from ZamPrint. Choose small, medium, large and custom L shape flags for events, shops and promotions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const flagTypes = [
  {
    title: "Small L Shape Flags",
    description:
      "Compact L shape flags suitable for counters, promotional desks, exhibitions and small branding displays.",
    image: small,
  },
  {
    title: "Medium L Shape Flags",
    description:
      "A balanced display size for retail promotions, indoor events, offices and business presentations.",
    image: medium,
  },
  {
    title: "Large L Shape Flags",
    description:
      "Eye-catching large L shape flags designed to make your brand more visible at events and promotional spaces.",
    image: large,
  },
  {
    title: "Custom L Shape Flags",
    description:
      "Custom printed L shape flags with your preferred design, branding, colours and required dimensions.",
    image: custom,
  },
];

const benefits = [
  "Custom printed designs with your business branding",
  "Vibrant colours for attractive promotional displays",
  "Suitable for exhibitions, events and retail spaces",
  "Different sizes to match your display requirements",
  "Professional printing with attention to detail",
  "Reliable printing solutions from ZamPrint",
];

const faqs = [
  {
    question: "What are L shape flags?",
    answer:
      "L shape flags are promotional display flags supported by a horizontal arm attached to a vertical pole, creating an L-shaped structure. They are used to display branding, messages and promotional graphics.",
  },
  {
    question: "Can I print my company logo on L shape flags?",
    answer:
      "Yes, we can print your company logo, brand colours, promotional message or custom artwork on L shape flags.",
  },
  {
    question: "Are different sizes available?",
    answer:
      "Yes, L shape flags can be arranged in different sizes according to your display space and promotional requirements.",
  },
  {
    question: "Where can L shape flags be used?",
    answer:
      "L shape flags are suitable for exhibitions, trade shows, retail stores, business events, promotional campaigns and other indoor or outdoor display settings.",
  },
];

export default function LShapeFlagPrintingPage() {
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
                L Shape Flag Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Make your brand stand out with professionally printed L shape
                flags from ZamPrint. Ideal for exhibitions, promotional events,
                retail displays and business branding.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20a%20quote%20for%20L%20shape%20flag%20printing."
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

            {/* COMPACT L SHAPE FLAG MOCKUP */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-xl bg-slate-100 p-5">
                  <div className="relative mx-auto flex h-64 max-w-xs items-center justify-center">
                    <div className="absolute bottom-5 left-1/2 h-3 w-44 -translate-x-1/2 rounded-full bg-slate-300 shadow-md" />

                    <div className="absolute bottom-7 left-1/2 h-48 w-1.5 -translate-x-1/2 rounded-full bg-slate-500 shadow-md" />

                    <div className="absolute left-1/2 top-10 h-1.5 w-36 rounded-full bg-slate-500" />

                    <div className="absolute left-[calc(50%+1.5rem)] top-11 flex h-20 w-28 items-center justify-center rounded-r-lg bg-gradient-to-br from-[#0875E8] to-[#071B3A] shadow-xl">
                      <div className="text-center">
                        <div className="text-lg font-black tracking-wide text-white">
                          ZAM
                        </div>
                        <div className="mt-1 text-[8px] font-bold tracking-widest text-cyan-200">
                          PRINT
                        </div>
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-[10px] font-bold tracking-widest text-slate-500">
                      L SHAPE FLAG
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-sm font-semibold text-slate-200">
                  Custom L Shape Promotional Flags
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#0875E8]">
              L Shape Flag Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Professional L Shape Flags for Business Promotion
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 text-base leading-8 text-slate-600">
              Promote your business with custom L shape flags printed by
              ZamPrint. Their distinctive horizontal banner design provides an
              attractive way to display your company logo, advertising message
              and promotional graphics. These flags are suitable for
              exhibitions, retail environments, events and business
              presentations.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need a small display or a larger promotional flag,
              we offer printing solutions to match your branding and display
              requirements in Dubai.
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
                Our L Shape Flag Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-5 leading-8 text-slate-600">
                Explore our L shape flag printing options and choose a suitable
                size and design for your business, event or promotional display.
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
                Why Choose ZamPrint for L Shape Flag Printing?
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Your promotional display represents your business. At ZamPrint,
                we focus on creating professional printed flags that help
                communicate your brand message and attract attention at
                different events and business locations.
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
              Get Custom L Shape Flags Printed for Your Business
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Give your brand a professional display with custom L shape flags
              from ZamPrint. Contact us today to discuss your printing
              requirements and get a quote.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20custom%20L%20shape%20flags."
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
