
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import gsm70 from "@/assets/images/latterhead/1-21.jpg";
import gsm80 from "@/assets/images/latterhead/3-15.jpg";
import gsm100 from "@/assets/images/latterhead/8-20.jpg";
import custom from "@/assets/images/latterhead/5-18.jpg"

export const metadata = {
  title: "Letterhead Printing in Dubai | ZamPrint",
  description: "Order letterhead printing in Dubai from ZamPrint. Choose 70, 80 and 100 GSM custom letterheads for professional business letters and documents.",
  keywords: [
    "letterhead printing Dubai",
    "custom letterhead printing Dubai",
    "business letterheads Dubai",
    "company letterhead printing Dubai",
    "letterheads Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/letterhead-printing-dubai",
  },
  openGraph: {
    title: "Letterhead Printing in Dubai | ZamPrint",
    description: "Order letterhead printing in Dubai from ZamPrint. Choose 70, 80 and 100 GSM custom letterheads for professional business letters and documents.",
    url: "https://zamprint.net/letterhead-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Letterhead Printing in Dubai | ZamPrint",
    description: "Order letterhead printing in Dubai from ZamPrint. Choose 70, 80 and 100 GSM custom letterheads for professional business letters and documents.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const letterheadTypes = [
  {
     title: "Wood Free 70 GSM Letterheads",
  description:
    "Wood free 70 GSM letterheads in Dubai, ideal for professional everyday business correspondence.",
  image: gsm70,
  },
  {
    title: "Wood Free 80 GSM Letterheads",
  description:
    "Wood free 80 GSM letterheads in Dubai, perfect for clear and professional business communication.",
  image: gsm80,
  },
  {
      title: "Wood Free 100 GSM Letterheads",
  description:
    "Wood free 100 GSM letterheads in Dubai, offering a premium feel for professional business documents.",
  image: gsm100,
  },
  {
    title: "Custom Letterheads",
    description:
      "Personalized letterhead designs created to match your company's communication style.",
    image: custom,
  },
];

const benefits = [
  "Professional business presentation",
  "Customized company branding",
  "Clear and attractive layouts",
  "Ideal for official correspondence",
  "Consistent business identity",
  "Personalized printing options",
];

const faqs = [
  {
    question: "What is a printed business letterhead?",
    answer:
      "A business letterhead is a printed document design that usually includes your company logo, name and contact details for official communication.",
  },
  {
    question: "Can I add my company logo to the letterhead?",
    answer:
      "Yes, you can provide your company logo and preferred brand details to create a customized letterhead.",
  },
  {
    question: "Can I request a custom letterhead design?",
    answer:
      "Yes, ZamPrint can help with customized letterhead printing according to your branding and design requirements.",
  },
  {
    question: "How can I place an order?",
    answer:
      "Contact our team through WhatsApp and share your design, quantity and printing requirements. We will help you with the next steps.",
  },
];

export default function LetterheadPrintingPage() {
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
                Letterhead Printing
                <span className="block text-[#08B9ED]">in Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Give your business communication a professional identity
                with customized printed letterheads. ZamPrint helps your
                company make a strong impression through branded business
                stationery.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20letterhead%20printing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#letterhead-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Letterheads
                </a>
              </div>
            </div>

            {/* LETTERHEAD MOCKUP */}
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-2xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="mx-auto max-w-sm rotate-[-2deg] rounded-lg bg-white p-6 shadow-2xl sm:p-9">
                  <div className="flex items-center justify-between border-b-2 border-[#0875E8] pb-5">
                    <div>
                      <h3 className="text-xl font-black text-[#071B3A]">
                        YOUR BRAND
                      </h3>
                      <p className="mt-1 text-[9px] font-semibold tracking-widest text-[#0875E8]">
                        YOUR BUSINESS NAME
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0875E8] text-xl font-black text-white">
                      Y
                    </div>
                  </div>

                  <div className="mt-7 space-y-3">
                    <div className="h-2 w-24 rounded bg-[#0875E8]" />
                    <div className="h-1.5 w-full rounded bg-slate-200" />
                    <div className="h-1.5 w-full rounded bg-slate-200" />
                    <div className="h-1.5 w-4/5 rounded bg-slate-200" />
                  </div>

                  <div className="mt-8 space-y-3">
                    <div className="h-1.5 w-full rounded bg-slate-200" />
                    <div className="h-1.5 w-full rounded bg-slate-200" />
                    <div className="h-1.5 w-3/4 rounded bg-slate-200" />
                  </div>

                  <div className="mt-12 border-t border-slate-200 pt-4">
                    <div className="h-1.5 w-2/3 rounded bg-[#08B9ED]" />
                    <div className="mt-2 h-1.5 w-1/2 rounded bg-slate-200" />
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
              Professional Letterhead Printing Services in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-lg leading-8 text-slate-600">
              Your business documents represent your company. Professionally
              designed letterheads help create a consistent brand image
              across quotations, official letters, proposals and everyday
              business correspondence. Make every communication count
              with ZamPrint.
            </p>
          </div>
        </section>

        {/* LETTERHEAD TYPES */}
        <section
          id="letterhead-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-bold tracking-[3px] text-[#0875E8]">
                EXPLORE OUR COLLECTION
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Explore Our Letterhead Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
                Choose from our range of professional letterhead printing
                options, designed to give your business documents a
                distinctive and professional identity.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {letterheadTypes.map((letterhead) => (
                <div
                  key={letterhead.title}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={letterhead.image}
                      alt={`${letterhead.title} printing in Dubai`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 h-1 w-12 rounded-full bg-[#08B9ED] transition-all duration-300 group-hover:w-20" />

                    <h3 className="text-xl font-bold text-[#071B3A]">
                      {letterhead.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {letterhead.description}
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
                Make Every Business Document Look Professional
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Build a recognizable business identity with branded
                letterheads. From simple layouts to customized company
                stationery, ZamPrint helps bring your brand identity
                to your business documents.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <p className="mt-3 leading-7 text-slate-200">
                Give your business communication a consistent and
                professional appearance.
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
              Ready to Print Your Letterheads?
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Give your business documents a professional look. Share
              your requirements with our team and let's get started.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20letterheads."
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
