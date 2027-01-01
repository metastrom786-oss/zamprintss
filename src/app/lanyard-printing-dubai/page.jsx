
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import id from "@/assets/images/lanyard/id.jpg";
import ready from "@/assets/images/lanyard/ready.jpg"
import event from "@/assets/images/lanyard/event.jpg"
import custom from "@/assets/images/lanyard/custom.webp"

export const metadata = {
  title: "Lanyard Printing in Dubai | Custom Lanyards - ZamPrint",
  description: "Get custom lanyard printing in Dubai from ZamPrint. Choose printed, event and ID card lanyards for companies, conferences and exhibitions.",
  keywords: [
    "lanyard printing Dubai",
    "custom lanyard printing Dubai",
    "printed lanyards Dubai",
    "event lanyards Dubai",
    "ID card lanyards Dubai",
    "lanyards Dubai",
    "lanyard suppliers in Dubai",
    "custom lanyards",
  ],
  alternates: {
    canonical: "https://zamprint.net/lanyard-printing-dubai",
  },
  openGraph: {
    title: "Lanyard Printing in Dubai | Custom Lanyards - ZamPrint",
    description: "Get custom lanyard printing in Dubai from ZamPrint. Choose printed, event and ID card lanyards for companies, conferences and exhibitions.",
    url: "https://zamprint.net/lanyard-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lanyard Printing in Dubai | Custom Lanyards - ZamPrint",
    description: "Get custom lanyard printing in Dubai from ZamPrint. Choose printed, event and ID card lanyards for companies, conferences and exhibitions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lanyardTypes = [
  {
    title: "Custom Printed Lanyards",
    description:
      "Personalized lanyards featuring your own logo, artwork, brand name and custom designs for everyday use and events.",
    image: custom,
  },
  {
     title: "Ready Matte Lanyard with Screen Printing",
  description:
    "Ready matte lanyards with screen printing in Dubai, ideal for employee IDs, events and corporate branding.",
  image: ready,
  },
  {
    title: "Event Lanyards",
    description:
      "Customized lanyards for exhibitions, conferences, seminars, trade shows and special events.",
    image: event,
  },
  {
    title: "ID Card Lanyards",
    description:
      "Practical lanyards for carrying employee badges, visitor passes, identification cards and access cards.",
    image: id,
  },
];

const benefits = [
  "Custom branding with your company logo and design.",
  "Suitable for offices, exhibitions and corporate events.",
  "Convenient for carrying ID cards and access badges.",
  "Professional appearance for employees and event teams.",
  "Different customization and attachment options.",
  "Printing solutions tailored to your branding requirements.",
];

const faqs = [
  {
    question: "Do you offer custom lanyard printing in Dubai?",
    answer:
      "Yes, ZamPrint offers custom lanyard printing solutions in Dubai for businesses, offices, exhibitions, conferences and events.",
  },
  {
    question: "Can I print my company logo on lanyards?",
    answer:
      "Yes, you can customize lanyards with your company logo, brand name, text or artwork to match your corporate identity.",
  },
  {
    question: "Can lanyards be used for ID cards?",
    answer:
      "Yes, lanyards are commonly used to carry employee ID cards, visitor badges, event passes and access cards.",
  },
  {
    question: "How can I order custom printed lanyards?",
    answer:
      "Contact ZamPrint through WhatsApp and share your design, quantity and requirements. Our team will help you with a suitable quotation.",
  },
];

export default function LanyardPrintingDubai() {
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
                Custom Lanyard{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Promote your brand with custom lanyard printing by
                ZamPrint. Create professional branded lanyards for
                employees, exhibitions, conferences, events and
                everyday ID card use.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20Lanyard%20Printing%20in%20Dubai."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#lanyard-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Lanyard Types
                </a>
              </div>
            </div>

            {/* LANYARD MOCKUP */}
            <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />

              <div className="relative w-full rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 p-7">
                  <div className="mx-auto flex h-64 w-full max-w-xs items-center justify-center">
                    <svg
                      viewBox="0 0 320 300"
                      className="h-full w-full drop-shadow-xl"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M105 35 C105 155 215 155 215 35"
                        fill="none"
                        stroke="#071B3A"
                        strokeWidth="20"
                        strokeLinecap="round"
                      />

                      <path
                        d="M105 35 C105 155 215 155 215 35"
                        fill="none"
                        stroke="#08B9ED"
                        strokeWidth="3"
                        strokeDasharray="7 7"
                      />

                      <path
                        d="M160 145 L160 205"
                        stroke="#071B3A"
                        strokeWidth="12"
                      />

                      <rect
                        x="125"
                        y="195"
                        width="70"
                        height="85"
                        rx="8"
                        fill="#0875E8"
                        stroke="#071B3A"
                        strokeWidth="4"
                      />

                      <rect
                        x="133"
                        y="205"
                        width="54"
                        height="65"
                        rx="4"
                        fill="#F4F8FC"
                      />

                      <circle
                        cx="160"
                        cy="215"
                        r="8"
                        fill="#08B9ED"
                      />

                      <text
                        x="160"
                        y="240"
                        textAnchor="middle"
                        fill="#071B3A"
                        fontSize="9"
                        fontWeight="bold"
                      >
                        YOUR BRAND
                      </text>

                      <text
                        x="160"
                        y="253"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="7"
                      >
                        ID CARD
                      </text>
                    </svg>
                  </div>

                  <p className="mt-3 text-center text-sm font-bold tracking-[3px] text-[#071B3A]">
                    CUSTOM LANYARD PRINTING
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between px-2 text-sm text-slate-300">
                  <span>Custom Branding</span>
                  <span className="text-[#08B9ED]">Professional Finish</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Lanyard Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Custom Lanyard Printing in Dubai for Businesses and Events
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Custom printed lanyards are a useful way to display
              company branding while keeping identification cards
              accessible. ZamPrint provides customized lanyard
              printing solutions for businesses, offices, exhibitions
              and event organizers.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need branded lanyards for your employees,
              visitor identification or a large event, you can customize
              your lanyards with your logo, text and preferred design.
            </p>
          </div>
        </section>

        {/* LANYARD CARDS */}
        <section
          id="lanyard-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Lanyard Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
                Explore customized lanyards for corporate branding,
                employee identification, exhibitions and events.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {lanyardTypes.map((item, index) => (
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
                Why Choose ZamPrint for Lanyard Printing?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-7 leading-8 text-slate-600">
                Give your business and events a professional identity
                with custom printed lanyards from ZamPrint. We help
                you create branded lanyards that combine everyday
                convenience with your company's visual identity.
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
              Ready to Create Your Custom Lanyards?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Share your branding ideas and requirements with
              ZamPrint. Contact our team today to discuss your
              custom lanyard printing project and get a quotation.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20Lanyard%20Printing%20in%20Dubai."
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
