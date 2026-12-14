
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import panel from "@/assets/images/cap/5 panal.jpg";
import embroidered from "@/assets/images/cap/Embroidered.jpg"
import sandwich from "@/assets/images/cap/sandwich.webp"
import custom from "@/assets/images/cap/custom.jpg"

export const metadata = {
  title: "Cap Printing in Dubai | Custom Caps - ZamPrint",
  description: "Get custom cap printing in Dubai from ZamPrint. Choose printed, DTF and embroidered caps for businesses, teams, events and promotions in Dubai.",
  keywords: [
    "cap printing Dubai",
    "custom cap printing Dubai",
    "embroidered caps Dubai",
    "DTF cap printing Dubai",
    "promotional caps Dubai",
    "custom printed caps Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/cap-printing-dubai",
  },
  openGraph: {
    title: "Cap Printing in Dubai | Custom Caps - ZamPrint",
    description: "Get custom cap printing in Dubai from ZamPrint. Choose printed, DTF and embroidered caps for businesses, teams, events and promotions in Dubai.",
    url: "https://zamprint.net/cap-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cap Printing in Dubai | Custom Caps - ZamPrint",
    description: "Get custom cap printing in Dubai from ZamPrint. Choose printed, DTF and embroidered caps for businesses, teams, events and promotions in Dubai.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const capTypes = [
  {
    title: "Custom Printed Caps",
    description:
      "Personalized caps printed with your own designs, logos and artwork for personal use, promotions and special occasions.",
    image: custom,
  },
  {
   title: "5 Panel Cap with DTF",
  description:
    "5 panel caps with DTF printing in Dubai, ideal for custom branding, promotional events and everyday wear.",
  image: panel,
  },
  {
     title: "Sandwich Caps",
  description:
    "Sandwich caps in Dubai with custom designs, ideal for corporate branding, promotional events and everyday wear.",
  image: sandwich,
  },
  {
    title: "Embroidered Caps",
    description:
      "Stylish caps with embroidered logos and designs, offering a distinctive and professional branded appearance.",
    image: embroidered,
  },
];

const benefits = [
  "Custom designs featuring your company logo or artwork.",
  "Suitable for corporate branding and promotional campaigns.",
  "Professional printing and embroidery options.",
  "Ideal for staff uniforms, teams and special events.",
  "Different styles and customization options available.",
  "Printing solutions tailored to your business requirements.",
];

const faqs = [
  {
    question: "Do you offer custom cap printing in Dubai?",
    answer:
      "Yes, ZamPrint offers customized cap printing solutions in Dubai for businesses, promotional campaigns, events, teams and personal requirements.",
  },
  {
    question: "Can I print my company logo on caps?",
    answer:
      "Yes, you can customize caps with your company logo, brand name, artwork or preferred design for corporate branding and promotional use.",
  },
  {
    question: "Do you offer embroidered caps?",
    answer:
      "You can discuss embroidered cap requirements with our team. Share your preferred design and quantity so we can guide you with suitable customization options.",
  },
  {
    question: "How can I get a quotation for custom caps?",
    answer:
      "Contact ZamPrint through WhatsApp and share your design, quantity and customization requirements. Our team will assist you with a quotation.",
  },
];

export default function CapPrintingDubai() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A]">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#08B9ED]/10 px-5 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Custom Cap{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Make your brand stand out with custom cap printing
                by ZamPrint. Create personalized, corporate and
                promotional caps featuring your logo, artwork and
                unique designs for businesses, teams and events.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20Cap%20Printing%20in%20Dubai."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#cap-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Cap Types
                </a>
              </div>
            </div>

            {/* CAP MOCKUP */}
            <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />

              <div className="relative w-full rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 p-7">
                  <div className="mx-auto flex h-64 w-full max-w-xs items-center justify-center">
                    <svg
                      viewBox="0 0 340 280"
                      className="h-full w-full drop-shadow-2xl"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M55 175 C55 105 105 38 170 38 C235 38 285 105 285 175 L285 190 L55 190 Z"
                        fill="#071B3A"
                        stroke="#06152e"
                        strokeWidth="5"
                      />

                      <path
                        d="M55 175 C105 148 235 148 285 175 L285 190 L55 190 Z"
                        fill="#0b2c55"
                      />

                      <path
                        d="M55 180 C20 180 10 202 28 215 C60 235 125 215 170 195 C215 215 280 235 312 215 C330 202 320 180 285 180 Z"
                        fill="#0b2c55"
                        stroke="#06152e"
                        strokeWidth="4"
                      />

                      <path
                        d="M170 40 L170 178"
                        stroke="#29476b"
                        strokeWidth="3"
                      />

                      <path
                        d="M170 48 C155 65 150 90 150 115"
                        fill="none"
                        stroke="#29476b"
                        strokeWidth="2"
                      />

                      <path
                        d="M170 48 C185 65 190 90 190 115"
                        fill="none"
                        stroke="#29476b"
                        strokeWidth="2"
                      />

                      <text
                        x="170"
                        y="137"
                        textAnchor="middle"
                        fill="#08B9ED"
                        fontSize="23"
                        fontWeight="bold"
                        letterSpacing="3"
                      >
                        YOUR
                      </text>

                      <text
                        x="170"
                        y="160"
                        textAnchor="middle"
                        fill="white"
                        fontSize="18"
                        fontWeight="bold"
                        letterSpacing="2"
                      >
                        BRAND
                      </text>
                    </svg>
                  </div>

                  <p className="mt-3 text-center text-sm font-bold tracking-[3px] text-[#071B3A]">
                    CUSTOM CAP PRINTING
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between px-2 text-sm text-slate-300">
                  <span>Custom Branding</span>
                  <span className="text-[#08B9ED]">Premium Finish</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Cap Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Custom Cap Printing in Dubai for Businesses and Events
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Custom caps are a practical way to promote your business,
              build brand recognition and create a unified look for
              your team. ZamPrint offers customized cap solutions
              designed around your branding and requirements.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need branded caps for employees, promotional
              giveaways, exhibitions or special events, we help you
              create personalized caps that make your brand more visible.
            </p>
          </div>
        </section>

        {/* CAP CARDS */}
        <section
          id="cap-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Cap Customization Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
                Explore cap customization options for corporate
                branding, promotional activities, events and teams.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {capTypes.map((item, index) => (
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
                Why Choose ZamPrint for Cap Printing?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-7 leading-8 text-slate-600">
                Give your brand a professional appearance with
                customized caps from ZamPrint. We focus on your
                design preferences and branding requirements to
                provide suitable cap customization solutions.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="mb-7 text-2xl font-bold">
                The ZamPrint Difference
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-extrabold text-[#071B3A]">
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

            <div className="space-y-5">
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

                  <p className="mt-5 border-t border-slate-100 pt-4 text-sm leading-8 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20">
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-4xl">
              Ready to Create Your Custom Caps?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Share your ideas and branding requirements with
              ZamPrint. Contact our team today to discuss your
              custom cap printing project and get a quotation.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20Cap%20Printing%20in%20Dubai."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-block rounded-lg bg-[#0875E8] px-9 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
            >
              Get a Free Quote on WhatsApp →
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
