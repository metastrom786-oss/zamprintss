
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import paper3 from "@/assets/images/bags/paper3.jpg";
import paper4 from "@/assets/images/bags/paper4.jpg"
import paper5 from "@/assets/images/bags/paper5.jpg"
import custom from "@/assets/images/bags/custom.jpg"

export const metadata = {
  title: "Paper Bag Printing in Dubai | Custom Name Bags - ZamPrint",
  description: "Order name bag printing in Dubai from ZamPrint. Choose A3, A4 and A5 custom printed paper name bags for shops, brands and packaging.",
  keywords: [
    "name bag printing Dubai",
    "custom paper bags Dubai",
    "printed name bags Dubai",
    "paper bag printing Dubai",
    "custom printed bags Dubai",
    "customized paper bags",
    "custom bags Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/name-bag-printing-dubai",
  },
  openGraph: {
    title: "Paper Bag Printing in Dubai | Custom Name Bags - ZamPrint",
    description: "Order name bag printing in Dubai from ZamPrint. Choose A3, A4 and A5 custom printed paper name bags for shops, brands and packaging.",
    url: "https://zamprint.net/name-bag-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paper Bag Printing in Dubai | Custom Name Bags - ZamPrint",
    description: "Order name bag printing in Dubai from ZamPrint. Choose A3, A4 and A5 custom printed paper name bags for shops, brands and packaging.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const bagTypes = [
  {
    title: "Paper Name Bag A3",
  description:
    "Paper name bags in A3 size with custom printing, ideal for shopping, packaging and business promotions.",
  image: paper3,
  },
  {
     title: "Paper Name Bag A4",
  description:
    "Paper name bags in A4 size with custom printing, ideal for shopping, packaging and business promotions.",
  image: paper4,
  },
  {
     title: "Paper Name Bag A5",
  description:
    "Paper name bags in A5 size with custom printing, ideal for shopping, packaging and business promotions.",
  image: paper5,
  },
  {
     title: "Custom Printed Name Bags",
    description:
      "Personalized bags featuring your preferred name, logo, artwork and custom designs for personal and promotional use.",
    image: custom,
  },
];

const benefits = [
  "Custom designs featuring names, logos and artwork.",
  "Suitable for corporate gifting and promotional campaigns.",
  "Personalized options for businesses, events and individuals.",
  "Attractive designs for brand visibility and everyday use.",
  "Different customization options to match your requirements.",
  "Printing solutions tailored to your preferred bag design.",
];

const faqs = [
  {
    question: "Do you offer custom name bag printing in Dubai?",
    answer:
      "Yes, ZamPrint offers customized bag printing solutions in Dubai for businesses, corporate gifting, promotional campaigns, events and personal requirements.",
  },
  {
    question: "Can I print my name or company logo on bags?",
    answer:
      "Yes, you can customize bags with your name, company logo, brand details, artwork or preferred design.",
  },
  {
    question: "What types of bags can I customize?",
    answer:
      "You can discuss custom printed name bags, corporate gift bags, promotional bags and personalized tote bags with our team.",
  },
  {
    question: "How can I get a quotation for custom bags?",
    answer:
      "Contact ZamPrint through WhatsApp and share your preferred bag style, design and quantity. Our team will help you with a suitable quotation.",
  },
];

export default function NameBagPrintingDubai() {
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
                Custom Name Bags{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Make your bags unique with custom name bag printing
                by ZamPrint. Personalize bags with names, company
                logos, artwork and creative designs for corporate
                gifting, promotions, events and everyday use.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20Custom%20Name%20Bag%20Printing%20in%20Dubai."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#bag-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Bag Types
                </a>
              </div>
            </div>

            {/* NAME BAG MOCKUP */}
            <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />

              <div className="relative w-full rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 p-7">
                  <div className="mx-auto flex h-64 w-full max-w-xs items-center justify-center">
                    <svg
                      viewBox="0 0 320 300"
                      className="h-full w-full drop-shadow-2xl"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M75 95 L245 95 L270 265 L50 265 Z"
                        fill="#0875E8"
                        stroke="#071B3A"
                        strokeWidth="5"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M105 100 C105 25 215 25 215 100"
                        fill="none"
                        stroke="#071B3A"
                        strokeWidth="13"
                        strokeLinecap="round"
                      />

                      <path
                        d="M105 100 C105 38 215 38 215 100"
                        fill="none"
                        stroke="#08B9ED"
                        strokeWidth="3"
                      />

                      <path
                        d="M65 135 L255 135"
                        stroke="#08B9ED"
                        strokeWidth="3"
                      />

                      <text
                        x="160"
                        y="180"
                        textAnchor="middle"
                        fill="white"
                        fontSize="23"
                        fontWeight="bold"
                        letterSpacing="2"
                      >
                        YOUR
                      </text>

                      <text
                        x="160"
                        y="207"
                        textAnchor="middle"
                        fill="#08B9ED"
                        fontSize="23"
                        fontWeight="bold"
                        letterSpacing="2"
                      >
                        NAME
                      </text>

                      <path
                        d="M110 225 L210 225"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="mt-3 text-center text-sm font-bold tracking-[3px] text-[#071B3A]">
                    CUSTOM NAME BAG PRINTING
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between px-2 text-sm text-slate-300">
                  <span>Personalized Designs</span>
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
              Custom Bag Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Custom Name Bag Printing in Dubai for Every Occasion
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Personalized bags are a creative way to express your
              style, promote your business and make your brand more
              recognizable. ZamPrint provides customized bag printing
              solutions for businesses, events, corporate gifting
              and personal use.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Add your name, company logo, message or custom artwork
              to create bags that match your preferred design and
              printing requirements.
            </p>
          </div>
        </section>

        {/* BAG CARDS */}
        <section
          id="bag-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Custom Bag Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
                Explore personalized bag printing options for
                corporate gifting, promotional campaigns, events
                and everyday use.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {bagTypes.map((item, index) => (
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
                Why Choose ZamPrint for Custom Bag Printing?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-7 leading-8 text-slate-600">
                Create personalized bags that reflect your style
                and business identity with ZamPrint. We focus on
                your preferred designs and customization needs
                to provide suitable bag printing solutions.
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
              Ready to Create Your Custom Name Bags?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Share your bag design and customization requirements
              with ZamPrint. Contact our team today to discuss
              your project and get a custom quotation.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20Custom%20Name%20Bag%20Printing%20in%20Dubai."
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
