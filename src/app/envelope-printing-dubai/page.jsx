
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dl from "@/assets/images/envelop/dl envelop.png";
import A5 from "@/assets/images/envelop/a5-envelope.webp";
import A4 from "@/assets/images/envelop/A4.jpg";
import custom from "@/assets/images/envelop/custom.jpg";

export const metadata = {
  title: "Envelope Printing in Dubai | Custom Envelopes - ZamPrint",
  description: "Get professional envelope printing in Dubai from ZamPrint. Choose DL, A5 and A4 custom envelopes for business letters, documents and branding.",
  keywords: [
    "envelope printing Dubai",
    "custom envelope printing Dubai",
    "DL envelope printing Dubai",
    "A4 envelope printing Dubai",
    "A5 envelope printing Dubai",
    "business envelopes Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/envelope-printing-dubai",
  },
  openGraph: {
    title: "Envelope Printing in Dubai | Custom Envelopes - ZamPrint",
    description: "Get professional envelope printing in Dubai from ZamPrint. Choose DL, A5 and A4 custom envelopes for business letters, documents and branding.",
    url: "https://zamprint.net/envelope-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Envelope Printing in Dubai | Custom Envelopes - ZamPrint",
    description: "Get professional envelope printing in Dubai from ZamPrint. Choose DL, A5 and A4 custom envelopes for business letters, documents and branding.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const envelopeTypes = [
  {
     title: "Ready Matte DL Envelopes",
  description:
    "Ready matte DL envelopes in Dubai, ideal for professional business letters and everyday correspondence.",
  image: dl,
  },
  {
     title: "Ready Matte A5 Envelopes",
  description:
    "Ready matte A5 envelopes in Dubai, perfect for business documents and professional correspondence.",
  image: A5,
  },
  {
     title: "Ready Matte A4 Envelopes",
  description:
    "Ready matte A4 envelopes in Dubai, suitable for business documents and important office correspondence.",
  image: A4,
  },
  {
    title: "Custom Envelopes",
    description:
      "Personalized envelope printing designed around your business and stationery requirements.",
    image: custom,
  },
];

const benefits = [
  "Professional business presentation",
  "Customized company branding",
  "Different envelope styles",
  "Ideal for official correspondence",
  "Consistent business stationery",
  "Personalized printing solutions",
];

const faqs = [
  {
    question: "What types of envelopes can I print?",
    answer:
      "ZamPrint offers corporate, branded, window and customized envelope printing for different business requirements.",
  },
  {
    question: "Can I print my company logo on envelopes?",
    answer:
      "Yes, you can include your company logo, brand colors, contact details and other branding elements.",
  },
  {
    question: "Are custom envelope designs available?",
    answer:
      "Yes, you can share your preferred design and requirements with our team for customized envelope printing.",
  },
  {
    question: "How can I order printed envelopes?",
    answer:
      "Contact ZamPrint on WhatsApp and share your envelope style, quantity and design requirements. Our team will assist you.",
  },
];

export default function EnvelopePrintingPage() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="overflow-hidden bg-white text-[#071B3A]">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-24 text-white">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#0875E8]/20 px-5 py-2 text-xs font-bold tracking-[3px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight md:text-6xl">
                Envelope Printing
                <span className="block text-[#08B9ED]">in Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Give your business correspondence a professional appearance
                with customized printed envelopes. Showcase your brand
                identity with business stationery designed by ZamPrint.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20envelope%20printing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#envelope-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Envelopes
                </a>
              </div>
            </div>

            {/* ENVELOPE MOCKUP */}
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-2xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="space-y-5">
                  <div className="rotate-[-4deg] rounded-xl bg-white p-6 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-black text-[#071B3A]">
                          YOUR BRAND
                        </h3>
                        <p className="mt-1 text-[9px] font-bold tracking-widest text-[#0875E8]">
                          BUSINESS STATIONERY
                        </p>
                      </div>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0875E8] text-xl font-black text-white">
                        Y
                      </div>
                    </div>

                    <div className="mt-8 h-1 w-full bg-[#0875E8]" />

                    <div className="mt-6 flex justify-end">
                      <div className="w-40 space-y-2">
                        <div className="h-2 w-full rounded bg-slate-200" />
                        <div className="h-2 w-4/5 rounded bg-slate-200" />
                        <div className="h-2 w-3/5 rounded bg-slate-200" />
                      </div>
                    </div>
                  </div>

                  <div className="rotate-[3deg] rounded-xl bg-gradient-to-br from-[#0875E8] to-[#08B9ED] p-6 shadow-xl">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black text-white">
                        YOUR BRAND
                      </h3>

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-lg font-black text-[#0875E8]">
                        Y
                      </div>
                    </div>

                    <div className="mt-8 border-t border-white/40 pt-4">
                      <p className="text-xs font-semibold text-white">
                        PROFESSIONAL BUSINESS COMMUNICATION
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-7 text-center text-sm font-semibold tracking-widest text-slate-200">
                  PROFESSIONAL BUSINESS STATIONERY
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold tracking-[3px] text-[#0875E8]">
              BUSINESS PRINTING SOLUTIONS
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
              Professional Envelope Printing Services in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-lg leading-8 text-slate-600">
              Envelopes are an important part of your company's business
              stationery. Whether you are sending official letters,
              invoices, proposals or business documents, customized
              envelopes help your brand maintain a professional and
              consistent identity.
            </p>
          </div>
        </section>

        {/* ENVELOPE TYPES */}
        <section
          id="envelope-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-bold tracking-[3px] text-[#0875E8]">
                EXPLORE OUR COLLECTION
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Explore Our Envelope Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
                Explore professional envelope printing options for
                corporate correspondence, business stationery and
                customized branding requirements.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {envelopeTypes.map((envelope) => (
                <div
                  key={envelope.title}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={envelope.image}
                      alt={`${envelope.title} printing in Dubai`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 h-1 w-12 rounded-full bg-[#08B9ED] transition-all duration-300 group-hover:w-20" />

                    <h3 className="text-xl font-bold text-[#071B3A]">
                      {envelope.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {envelope.description}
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
              <span className="text-sm font-bold tracking-[3px] text-[#0875E8]">
                THE ZAMPRINT ADVANTAGE
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
                Give Your Business Correspondence a Branded Look
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Your brand identity should be consistent across every
                business touchpoint. Customized envelopes help your
                correspondence look organized, recognizable and
                professional.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <p className="mt-3 leading-7 text-slate-200">
                Make every business communication reflect your company's
                professional identity.
              </p>

              <div className="mt-7 space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-bold text-[#071B3A]">
                      ✓
                    </span>

                    <span className="font-medium text-slate-100">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="text-sm font-bold tracking-[3px] text-[#0875E8]">
                GOT QUESTIONS?
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="mt-12 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#071B3A]">
                    {faq.question}

                    <span className="text-2xl text-[#0875E8] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-center text-white">
          <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-sm font-bold tracking-[3px] text-[#08B9ED]">
              LET'S GET STARTED
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Ready to Print Your Envelopes?
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Share your envelope printing requirements with our team.
              Let's create professional business stationery for your brand.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20envelopes."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-lg bg-[#0875E8] px-9 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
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
