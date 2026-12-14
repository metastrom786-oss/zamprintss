
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import country from "@/assets/images/confrane flag/large.jpg";
import international from "@/assets/images/confrane flag/medum.webp";
import corporate from "@/assets/images/confrane flag/large.jpg";
import custom from "@/assets/images/confrane flag/1-9.jpg";

export const metadata = {
  title: "Conference Flag Printing in Dubai | ZamPrint",
  description: "Order conference flag printing in Dubai from ZamPrint. Get country, corporate and custom conference flags for offices, events and meetings.",
  keywords: [
    "conference flag printing Dubai",
    "custom conference flags Dubai",
    "country flags Dubai",
    "corporate conference flags Dubai",
    "conference flags Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/conference-flag-printing-dubai",
  },
  openGraph: {
    title: "Conference Flag Printing in Dubai | ZamPrint",
    description: "Order conference flag printing in Dubai from ZamPrint. Get country, corporate and custom conference flags for offices, events and meetings.",
    url: "https://zamprint.net/conference-flag-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conference Flag Printing in Dubai | ZamPrint",
    description: "Order conference flag printing in Dubai from ZamPrint. Get country, corporate and custom conference flags for offices, events and meetings.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const flagTypes = [
  {
    title: "Country Conference Flags",
    description:
      "Professional country flags for conferences, diplomatic meetings, international events and official gatherings.",
    image: country,
  },
  {
    title: "International Conference Flags",
    description:
      "Display multiple country flags at international conferences, exhibitions, seminars and corporate events.",
    image: international,
  },
  {
    title: "Corporate Conference Flags",
    description:
      "Branded conference flags designed to represent your company, organisation or business at professional events.",
    image: corporate,
  },
  {
    title: "Custom Conference Flags",
    description:
      "Custom printed conference flags featuring your preferred designs, colours, logos and branding.",
    image: custom,
  },
];

const benefits = [
  "Custom flag designs for conferences and events",
  "Suitable for corporate and international gatherings",
  "Professional presentation for meeting spaces",
  "Different flag designs to match your requirements",
  "Clear and vibrant printed graphics",
  "Printing solutions from ZamPrint",
];

const faqs = [
  {
    question: "What are conference flags?",
    answer:
      "Conference flags are display flags used at conferences, seminars, corporate meetings and international events. They can represent countries, organisations or businesses.",
  },
  {
    question: "Can I order flags for multiple countries?",
    answer:
      "Yes, you can request multiple country flags for international conferences, meetings and other events. Share your required country list with us when requesting a quote.",
  },
  {
    question: "Can conference flags include a company logo?",
    answer:
      "Yes, custom conference flags can feature your company logo, organisation name, brand colours or other approved artwork.",
  },
  {
    question: "Where are conference flags commonly used?",
    answer:
      "Conference flags are commonly displayed in conference halls, meeting rooms, seminar venues, exhibitions, corporate events and international gatherings.",
  },
];

export default function ConferenceFlagPrintingPage() {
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
                Conference Flag Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Create a professional event presentation with conference
                flags from ZamPrint. Suitable for international gatherings,
                corporate meetings, seminars and exhibitions.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20a%20quote%20for%20conference%20flag%20printing."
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

            {/* COMPACT CONFERENCE FLAGS MOCKUP */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-xl bg-slate-100 p-5">
                  <div className="relative mx-auto flex h-64 max-w-xs items-center justify-center">
                    {/* Conference display poles */}
                    <div className="absolute bottom-12 left-[22%] h-36 w-1 rounded-full bg-slate-500" />
                    <div className="absolute bottom-12 left-1/2 h-36 w-1 rounded-full bg-slate-500" />
                    <div className="absolute bottom-12 right-[22%] h-36 w-1 rounded-full bg-slate-500" />

                    {/* Left flag */}
                    <div className="absolute left-[calc(22%-0.1rem)] top-10 flex h-12 w-14 items-center justify-center rounded-r-sm bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-md">
                      <span className="text-xs font-black text-white">UAE</span>
                    </div>

                    {/* Centre flag */}
                    <div className="absolute left-1/2 top-10 flex h-12 w-14 -translate-x-1/2 items-center justify-center rounded-r-sm bg-gradient-to-br from-[#0875E8] to-[#071B3A] shadow-md">
                      <span className="text-[9px] font-black text-white">
                        ZAM
                      </span>
                    </div>

                    {/* Right flag */}
                    <div className="absolute right-[calc(22%-0.1rem)] top-10 flex h-12 w-14 items-center justify-center rounded-r-sm bg-gradient-to-br from-red-500 to-red-700 shadow-md">
                      <span className="text-[9px] font-black text-white">
                        FLAG
                      </span>
                    </div>

                    {/* Bases */}
                    <div className="absolute bottom-8 left-[22%] h-3 w-12 -translate-x-1/2 rounded-full bg-slate-400 shadow-md" />
                    <div className="absolute bottom-8 left-1/2 h-3 w-12 -translate-x-1/2 rounded-full bg-slate-400 shadow-md" />
                    <div className="absolute bottom-8 right-[22%] h-3 w-12 translate-x-1/2 rounded-full bg-slate-400 shadow-md" />

                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-[10px] font-bold tracking-widest text-slate-500">
                      CONFERENCE FLAGS
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-sm font-semibold text-slate-200">
                  Professional Conference Flag Displays
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#0875E8]">
              Conference Flag Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Professional Flags for Conferences and Corporate Events
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-6 text-base leading-8 text-slate-600">
              Make your conferences and professional gatherings more
              presentable with custom conference flags from ZamPrint. These
              flags are ideal for displaying country identities, company
              branding and organisational representation at different events.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need individual country flags, multiple flags for
              an international gathering or branded corporate flags, we offer
              printing solutions to suit your event requirements in Dubai.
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
                Our Conference Flag Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-5 leading-8 text-slate-600">
                Explore our conference flag options for international
                gatherings, corporate meetings, exhibitions and professional
                events.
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
                Why Choose ZamPrint for Conference Flag Printing?
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Conference flags help create a professional atmosphere and
                represent the participants, organisations and countries
                involved in an event. ZamPrint provides customised printing
                solutions to help make your conference displays look
                professional and organised.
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
              Get Custom Conference Flags Printed for Your Event
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Make your next conference or corporate event more professional
              with custom flags from ZamPrint. Contact us to discuss your
              requirements and get a quote.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20conference%20flags."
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
