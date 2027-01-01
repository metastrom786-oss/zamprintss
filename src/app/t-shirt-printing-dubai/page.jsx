
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import round from "@/assets/images/t-shirt/t-shirt-printing2.jpg";
import polo from "@/assets/images/t-shirt/t-shirt-printing5.jpg"
import neck from "@/assets/images/t-shirt/t-shirt-printing8.jpg"
import custom from "@/assets/images/t-shirt/Total-1-scaled-1.webp"

export const metadata = {
  title: "T-Shirt Printing in Dubai | Custom T-Shirts - ZamPrint",
  description: "Get custom T-shirt printing in Dubai from ZamPrint. Choose quality printed T-shirts for businesses, events, promotions and personalized gifts.",
  keywords: [
    "t shirt printing Dubai",
    "custom t shirt printing Dubai",
    "personalized t shirts Dubai",
    "DTF printing Dubai",
    "corporate t shirt printing Dubai",
    "promotional t shirts Dubai",
    "Round Neck T-Shirt DTF printing Dubai",
    "Round Neck T-Shirt with Embroidery",
    "Polo T-Shirt with Embroidery printing Dubai",
    "customize t shirt Dubai",
    "t shirt print Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/t-shirt-printing-dubai",
  },
  openGraph: {
    title: "T-Shirt Printing in Dubai | Custom T-Shirts - ZamPrint",
    description: "Get custom T-shirt printing in Dubai from ZamPrint. Choose quality printed T-shirts for businesses, events, promotions and personalized gifts.",
    url: "https://zamprint.net/t-shirt-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "T-Shirt Printing in Dubai | Custom T-Shirts - ZamPrint",
    description: "Get custom T-shirt printing in Dubai from ZamPrint. Choose quality printed T-shirts for businesses, events, promotions and personalized gifts.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tShirtTypes = [
  {
    title: "Custom Printed T-Shirts",
    description:
      "Personalized t-shirts printed with your own designs, artwork, logos and messages for any occasion.",
    image: custom,
  },
  {
    title: "Round Neck T-Shirt DTF",
  description:
    "Round neck DTF printed T-shirts in Dubai with vibrant designs, ideal for branding, events and everyday wear.",
  image: round,
  },
  {
     title: "Round Neck T-Shirt with Embroidery",
  description:
    "Round neck embroidered T-shirts in Dubai with elegant stitching, ideal for uniforms, branding and everyday wear.",
  image: neck,
  },
  {
   title: "Polo T-Shirt with Embroidery",
  description:
    "Polo embroidered T-shirts in Dubai with a smart, professional look, ideal for uniforms and corporate branding.",
  image: polo,
  },
];

const benefits = [
  "High-quality printing with vibrant and attractive colours.",
  "Custom designs featuring your logo, artwork or branding.",
  "Suitable for businesses, teams, events and personal use.",
  "Professional finishing for a clean and polished appearance.",
  "Different styles and printing options to suit your requirements.",
  "Reliable printing solutions for businesses and individuals in Dubai.",
];

const faqs = [
  {
    question: "Do you offer custom t-shirt printing in Dubai?",
    answer:
      "Yes, ZamPrint offers custom t-shirt printing in Dubai for businesses, events, promotional campaigns, teams and personal requirements.",
  },
  {
    question: "Can I print my company logo on t-shirts?",
    answer:
      "Yes, you can print your company logo, brand name, artwork or custom design on t-shirts for staff uniforms, corporate branding and promotional activities.",
  },
  {
    question: "What types of t-shirts can I order?",
    answer:
      "You can request custom printed t-shirts, corporate t-shirts, promotional t-shirts and event t-shirts according to your design and requirements.",
  },
  {
    question: "How can I get a quote for t-shirt printing?",
    answer:
      "Contact ZamPrint through WhatsApp and share your design, quantity and printing requirements. Our team will help you with a suitable quotation.",
  },
];

export default function TShirtPrintingDubai() {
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
                T-Shirt{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Bring your ideas to life with custom t-shirt printing by
                ZamPrint. Create branded, promotional and personalized
                t-shirts with professional printing for your business,
                events and everyday needs.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20T-Shirt%20Printing%20in%20Dubai."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#t-shirt-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore T-Shirt Types
                </a>
              </div>
            </div>

            {/* T-SHIRT MOCKUP */}
            <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />

              <div className="relative w-full rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 p-7">
                  <div className="relative mx-auto flex h-64 w-64 items-center justify-center">
                    <svg
                      viewBox="0 0 300 300"
                      className="h-full w-full drop-shadow-2xl"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M95 42 L125 25 Q150 48 175 25 L205 42 L270 78 L240 135 L207 118 L207 275 L93 275 L93 118 L60 135 L30 78 Z"
                        fill="#071B3A"
                        stroke="#06152e"
                        strokeWidth="4"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M125 25 Q150 72 175 25"
                        fill="none"
                        stroke="#263f60"
                        strokeWidth="5"
                      />
                      <path
                        d="M125 25 Q150 62 175 25"
                        fill="none"
                        stroke="#08B9ED"
                        strokeWidth="2"
                      />
                      <text
                        x="150"
                        y="145"
                        textAnchor="middle"
                        fill="#08B9ED"
                        fontSize="19"
                        fontWeight="bold"
                        letterSpacing="2"
                      >
                        YOUR
                      </text>
                      <text
                        x="150"
                        y="170"
                        textAnchor="middle"
                        fill="white"
                        fontSize="21"
                        fontWeight="bold"
                        letterSpacing="2"
                      >
                        BRAND
                      </text>
                      <path
                        d="M125 187 L175 187"
                        stroke="#08B9ED"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="mt-3 text-center text-sm font-bold tracking-[3px] text-[#071B3A]">
                    CUSTOM T-SHIRT PRINTING
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between px-2 text-sm text-slate-300">
                  <span>Custom Designs</span>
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
              Custom Apparel Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Custom T-Shirt Printing in Dubai for Every Occasion
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Make your brand, team or personal style stand out with
              custom t-shirt printing from ZamPrint. Whether you need
              branded clothing for your company, promotional apparel
              for marketing or customized t-shirts for an event, we
              provide printing solutions tailored to your needs.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              From simple designs to eye-catching branded artwork,
              our t-shirt printing services help turn your ideas into
              wearable designs in Dubai.
            </p>
          </div>
        </section>

        {/* T-SHIRT CARDS */}
        <section
          id="t-shirt-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our T-Shirt Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
                Discover custom t-shirt printing options for businesses,
                promotional campaigns, events and personal use.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {tShirtTypes.map((item, index) => (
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
                Why Choose ZamPrint for T-Shirt Printing?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-7 leading-8 text-slate-600">
                Your printed t-shirts represent your style and your
                brand. At ZamPrint, we focus on providing customized
                printing solutions that match your requirements and
                help you create a professional impression.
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
              Ready to Print Your Custom T-Shirts?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Bring your design ideas to ZamPrint. Contact our team
              today to discuss your t-shirt printing requirements and
              get a custom quotation.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20T-Shirt%20Printing%20in%20Dubai."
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
