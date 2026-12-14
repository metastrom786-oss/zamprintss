
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import small from "@/assets/images/eye drop/normal.jpg";
import medium from "@/assets/images/eye drop/medum.jpg";
import large from "@/assets/images/eye drop/large.jpg";
import custom from "@/assets/images/eye drop/4-8.jpg";

export const metadata = {
  title: "Tear Drop Flag Printing in Dubai | ZamPrint",
  description: "Order tear drop flag printing in Dubai from ZamPrint. Choose small, medium, large and custom tear drop flags for events and promotions.",
  keywords: [
    "tear drop flag printing Dubai",
    "custom tear drop flags Dubai",
    "teardrop flags Dubai",
    "promotional flags Dubai",
    "tear drop flags Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/tear-drop-flag-printing-dubai",
  },
  openGraph: {
    title: "Tear Drop Flag Printing in Dubai | ZamPrint",
    description: "Order tear drop flag printing in Dubai from ZamPrint. Choose small, medium, large and custom tear drop flags for events and promotions.",
    url: "https://zamprint.net/tear-drop-flag-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tear Drop Flag Printing in Dubai | ZamPrint",
    description: "Order tear drop flag printing in Dubai from ZamPrint. Choose small, medium, large and custom tear drop flags for events and promotions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tearDropFlagTypes = [
  {
    title: "Small Tear Drop Flags",
    description:
      "Compact tear drop flags ideal for shop entrances, indoor promotions, exhibitions and smaller advertising displays.",
    image: small,
  },
  {
    title: "Medium Tear Drop Flags",
    description:
      "Versatile medium-sized tear drop flags that help businesses display their branding and promotional messages.",
    image: medium,
  },
  {
    title: "Large Tear Drop Flags",
    description:
      "Large tear drop flags designed to create a strong visual presence at outdoor events, storefronts and promotional campaigns.",
    image: large,
  },
  {
    title: "Custom Tear Drop Flags",
    description:
      "Personalized tear drop flags featuring your company logo, brand colors, promotional graphics and preferred design.",
    image: custom,
  },
];

const benefits = [
  "Custom printing with your business logo and promotional artwork.",
  "Different flag sizes to suit your advertising requirements.",
  "Distinctive tear drop shape for attractive brand displays.",
  "Suitable for exhibitions, events, shops and outdoor promotions.",
  "Professional printing with clean and attractive finishing.",
  "Customized promotional flag solutions from ZamPrint.",
];

const faqs = [
  {
    question: "What are tear drop flags used for?",
    answer:
      "Tear drop flags are commonly used for business advertising, exhibitions, promotional events, retail shops, outdoor displays and brand awareness campaigns.",
  },
  {
    question: "Can I print my company logo on tear drop flags?",
    answer:
      "Yes! You can customize your tear drop flags with your company logo, brand colors, promotional messages and preferred artwork.",
  },
  {
    question: "Are tear drop flags available in different sizes?",
    answer:
      "Yes, tear drop flags can be customized in different sizes to suit your display area and promotional requirements.",
  },
  {
    question: "How can I order custom tear drop flags in Dubai?",
    answer:
      "Contact ZamPrint through WhatsApp and share your preferred design, quantity and size. Our team will assist you with your requirements.",
  },
];

export default function TearDropFlagPrintingDubai() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A]">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 lg:py-24">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#08B9ED]/10 px-4 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                Tear Drop Flag Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Promote your business with professionally printed custom tear
                drop flags. ZamPrint offers attractive flag printing solutions
                for shops, exhibitions, events and outdoor advertising.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20custom%20tear%20drop%20flags."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#tear-drop-flag-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:bg-white/10"
                >
                  Explore Tear Drop Flag Types
                </a>
              </div>
            </div>

            {/* COMPACT TEAR DROP FLAG MOCKUP */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-sm md:p-6">
                <div className="rounded-2xl bg-[#E8EEF5] p-5 shadow-inner md:p-6">
                  <div className="flex items-end justify-center gap-6">
                    <div className="flex flex-col items-center">
                      <div
                        className="flex h-48 w-24 items-center justify-center bg-gradient-to-br from-[#0875E8] to-[#08B9ED] shadow-lg"
                        style={{
                          clipPath:
                            "polygon(50% 0%, 100% 18%, 100% 78%, 50% 100%, 0% 78%, 0% 18%)",
                          borderRadius: "50% 50% 50% 50% / 25% 25% 25% 25%",
                        }}
                      >
                        <div className="text-center text-white">
                          <p className="text-[9px] font-bold tracking-[2px]">
                            YOUR
                          </p>
                          <p className="mt-1 text-sm font-extrabold">
                            BRAND
                          </p>
                          <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-white" />
                        </div>
                      </div>
                      <div className="h-3 w-1 bg-slate-500" />
                      <div className="h-2 w-12 rounded-full bg-slate-600" />
                    </div>

                    <div className="flex flex-col items-center">
                      <div
                        className="flex h-40 w-20 items-center justify-center bg-gradient-to-br from-[#071B3A] to-[#0875E8] shadow-lg"
                        style={{
                          clipPath:
                            "polygon(50% 0%, 100% 18%, 100% 78%, 50% 100%, 0% 78%, 0% 18%)",
                        }}
                      >
                        <div className="text-center text-white">
                          <p className="text-[8px] font-bold tracking-[1px]">
                            PROMOTE
                          </p>
                          <p className="mt-1 text-xs font-extrabold">
                            TODAY
                          </p>
                        </div>
                      </div>
                      <div className="h-3 w-1 bg-slate-500" />
                      <div className="h-2 w-10 rounded-full bg-slate-600" />
                    </div>
                  </div>

                  <div className="mt-5 rounded-lg bg-white px-4 py-3 text-center shadow-sm">
                    <p className="text-xs font-extrabold tracking-[2px] text-[#071B3A]">
                      CUSTOM TEAR DROP FLAGS
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Make Your Brand Stand Out
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-center text-sm font-semibold tracking-wide text-white">
                  PROFESSIONAL PROMOTIONAL FLAGS
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION SECTION */}
        <section className="px-6 py-20 md:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Advertising Solutions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Professional Tear Drop Flag Printing in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Tear drop flags are an effective promotional display solution
              for businesses looking to attract attention and improve brand
              visibility. Their distinctive shape and custom printed designs
              make them suitable for shops, exhibitions, outdoor events and
              marketing campaigns.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              At ZamPrint, we offer custom tear drop flag printing in Dubai
              with different size and design options. Display your company
              logo, promotional message or brand graphics with flags created
              according to your business requirements.
            </p>
          </div>
        </section>

        {/* TEAR DROP FLAG TYPES */}
        <section
          id="tear-drop-flag-types"
          className="bg-[#F4F8FC] px-6 py-20 md:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Tear Drop Flag Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 text-base leading-8 text-slate-600">
                Explore our range of custom tear drop flags and choose a
                suitable display option for your business or promotional
                campaign.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {tearDropFlagTypes.map((item, index) => (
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

        {/* BENEFITS SECTION */}
        <section className="px-6 py-20 md:px-10">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                The ZamPrint Advantage
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
                Why Choose ZamPrint for Tear Drop Flag Printing?
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 text-base leading-8 text-slate-600">
                The right promotional flag can help your business stand out
                and communicate your message effectively. ZamPrint provides
                customized tear drop flag printing solutions to support your
                advertising and branding needs.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <div className="mt-7 space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-bold text-[#071B3A]">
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

        {/* FAQ SECTION */}
        <section className="bg-[#F4F8FC] px-6 py-20 md:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Got Questions?
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="space-y-5">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-[#071B3A]">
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
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 md:px-10">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Make Your Brand Stand Out with Custom Tear Drop Flags
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
              Give your business more visibility with professionally printed
              tear drop flags. Contact ZamPrint to discuss your custom flag
              requirements.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20custom%20tear%20drop%20flags."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-block rounded-lg bg-[#0875E8] px-9 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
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
