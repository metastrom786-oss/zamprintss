
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import promotional from "@/assets/images/flayrs/5-12.jpg"
import A4flyer from "@/assets/images/flayrs/8-14.jpg"
import doubleside from "@/assets/images/flayrs/doubleside.jpg"
import dlflyer from "@/assets/images/flayrs/DL-Flyer_printing.jpg"

export const metadata = {
  title: "Flyer Printing in Dubai | ZamPrint",
  description: "Get professional flyer printing in Dubai from ZamPrint. Choose high-quality A4, A5 and DL flyers for business promotions, marketing and events.",
  keywords: [
    "flyer printing dubai",
    "custom flyer printing Dubai",
    "flyer printing services Dubai",
    "A4 flyer printing Dubai",
    "A5 flyer printing Dubai",
    "DL flyer printing Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/flyer-printing-dubai",
  },
  openGraph: {
    title: "Flyer Printing in Dubai | ZamPrint",
    description: "Get professional flyer printing in Dubai from ZamPrint. Choose high-quality A4, A5 and DL flyers for business promotions, marketing and events.",
    url: "https://zamprint.net/flyer-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flyer Printing in Dubai | ZamPrint",
    description: "Get professional flyer printing in Dubai from ZamPrint. Choose high-quality A4, A5 and DL flyers for business promotions, marketing and events.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const flyerTypes = [
  {
    title: "A5 Promotional Flyers",
    description:
      "Perfect for promotions, events, special offers and everyday business marketing.",
    image: promotional,
  },
  {
    title: "A4 Flyers",
    description:
      "More space for your message, product details, offers and promotional content.",
    image: A4flyer,
  },
  {
    title: "Double-Sided Flyers",
    description:
      "Make the most of both sides with attractive designs and detailed information.",
    image: doubleside,
  },
  {
   title: "DL Flyers",
  description:
    "DL flyer printing in Dubai with vibrant colors and professional quality for business promotions.",
  image: dlflyer,
  },
];

const benefits = [
  "Professional and attractive print quality",
  "Custom designs to match your brand",
  "Different flyer sizes and styles",
  "Ideal for business promotions and events",
  "Suitable for marketing campaigns",
  "Personalized printing solutions",
];

const faqs = [
  {
    question: "What types of flyers does ZamPrint offer?",
    answer:
      "We offer A5 flyers, A4 flyers, double-sided flyers and custom flyer printing for different business and promotional needs.",
  },
  {
    question: "Can I print flyers with my own design?",
    answer:
      "Yes, you can provide your own artwork and design for printing. You can also contact our team to discuss your requirements.",
  },
  {
    question: "Can flyers be printed on both sides?",
    answer:
      "Yes, we provide double-sided flyer printing so you can use both sides to share your promotional message.",
  },
  {
    question: "How can I place a flyer printing order?",
    answer:
      "Contact ZamPrint on WhatsApp and share your flyer size, quantity and design requirements. Our team will assist you with your order.",
  },
];

export default function FlyerPrintingPage() {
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
                Flyer Printing
                <span className="block text-[#08B9ED]">in Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Promote your business, products and special offers with
                professionally printed flyers. ZamPrint provides customized
                flyer printing solutions to help your brand get noticed.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20flyer%20printing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#flyer-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Flyer Types
                </a>
              </div>
            </div>

            {/* FLYER MOCKUP */}
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-2xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rotate-[-3deg] overflow-hidden rounded-xl bg-white p-3 shadow-xl">
                    <div className="flex h-56 flex-col justify-between bg-gradient-to-br from-[#0875E8] to-[#08B9ED] p-5 text-white">
                      <span className="text-xs font-bold tracking-widest">
                        YOUR BRAND
                      </span>

                      <div>
                        <h3 className="text-3xl font-black">BIG</h3>
                        <h3 className="text-3xl font-black">OFFER!</h3>
                        <p className="mt-2 text-xs">
                          Make your business stand out.
                        </p>
                      </div>

                      <span className="text-xs font-bold">
                        PROMOTE YOUR BUSINESS
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 rotate-[3deg] overflow-hidden rounded-xl bg-white p-3 shadow-xl">
                    <div className="flex h-56 flex-col justify-between bg-gradient-to-br from-[#071B3A] to-[#174D85] p-5 text-white">
                      <span className="text-xs font-bold tracking-widest">
                        NEW COLLECTION
                      </span>

                      <div>
                        <h3 className="text-2xl font-black">MAKE</h3>
                        <h3 className="text-2xl font-black text-[#08B9ED]">
                          AN IMPACT
                        </h3>
                        <p className="mt-2 text-xs">
                          Creative ideas. Powerful printing.
                        </p>
                      </div>

                      <span className="text-xs font-bold">
                        DESIGNED FOR YOUR BRAND
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-7 text-center text-sm font-semibold tracking-widest text-slate-200">
                  PROFESSIONAL FLYER PRINTING BY ZAMPRINT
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
              Professional Flyer Printing Services in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-lg leading-8 text-slate-600">
              Flyers are a simple and effective way to communicate with your
              customers. Whether you are advertising a new product, promoting
              an event or sharing a special offer, ZamPrint helps you create
              printed marketing materials that represent your business.
            </p>
          </div>
        </section>

        {/* FLYER TYPES */}
        <section id="flyer-types" className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-bold tracking-[3px] text-[#0875E8]">
                EXPLORE OUR COLLECTION
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Explore Our Flyer Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
                Discover flyer printing options for business promotions,
                marketing campaigns, events and special offers.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {flyerTypes.map((flyer) => (
                <div
                  key={flyer.title}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={flyer.image}
                      alt={`${flyer.title} printing in Dubai`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 h-1 w-12 rounded-full bg-[#08B9ED] transition-all duration-300 group-hover:w-20" />

                    <h3 className="text-xl font-bold text-[#071B3A]">
                      {flyer.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {flyer.description}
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
                Make Your Marketing Message Stand Out
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Give your business a professional look with customized flyer
                printing. From simple promotional flyers to creative
                marketing materials, we help bring your ideas to print.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <p className="mt-3 leading-7 text-slate-200">
                Make your promotional message stand out with professionally
                printed flyers designed around your business.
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
              Ready to Print Your Flyers?
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Tell us about your flyer printing requirements. Contact
              ZamPrint and let us help you promote your business.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20flyers."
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
