
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import self from "@/assets/images/stamp/self ink.jpg";
import rubber from "@/assets/images/stamp/rubber.jpg";
import company from "@/assets/images/stamp/company.jpg";
import custom from "@/assets/images/stamp/custom.jpg";

export const metadata = {
  title: "Stamp Printing in Dubai | Custom Stamps - ZamPrint",
  description: "Order custom stamp printing in Dubai from ZamPrint. Get personalized business stamps, company stamps and office stamps for your daily business needs.",
  keywords: [
    "stamp printing Dubai",
    "custom stamp printing Dubai",
    "company stamp Dubai",
    "business stamp Dubai",
    "rubber stamp printing Dubai",
    "self-inking stamps Dubai",
    "office stamp printing Dubai",
    "personalized stamps Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/stamp-printing-dubai",
  },
  openGraph: {
    title: "Stamp Printing in Dubai | Custom Stamps - ZamPrint",
    description: "Order custom stamp printing in Dubai from ZamPrint. Get personalized business stamps, company stamps and office stamps for your daily business needs.",
    url: "https://zamprint.net/stamp-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stamp Printing in Dubai | Custom Stamps - ZamPrint",
    description: "Order custom stamp printing in Dubai from ZamPrint. Get personalized business stamps, company stamps and office stamps for your daily business needs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const stampTypes = [
  {
    title: "Self-Inking Stamps",
    image: self,
    description:
      "Convenient self-inking stamps for everyday office documentation and business requirements.",
  },
  {
    title: "Rubber Stamps",
    image: rubber,
    description:
      "Traditional rubber stamps designed for clear and professional impressions on documents.",
  },
  {
    title: "Company Logo Stamps",
    image: company,
    description:
      "Custom company stamps featuring your business logo and branding details.",
  },
  {
    title: "Custom Stamps",
    image: custom,
    description:
      "Personalized stamps created according to your preferred text and design requirements.",
  },
];

const benefits = [
  "Custom designs according to your requirements",
  "Clear and professional stamp impressions",
  "Suitable for offices and businesses",
  "Different stamp styles and options",
  "Ideal for company documents and branding",
  "Professional printing support",
];

const faqs = [
  {
    question: "What types of stamps does ZamPrint offer?",
    answer:
      "We offer different stamp options, including self-inking stamps, rubber stamps, company logo stamps and custom-designed stamps.",
  },
  {
    question: "Can I get a stamp with my company logo?",
    answer:
      "Yes! You can request a custom stamp featuring your company logo and preferred business details.",
  },
  {
    question: "Can I customize the text on my stamp?",
    answer:
      "Yes, you can share your preferred text and design requirements with our team to create a stamp that suits your needs.",
  },
  {
    question: "How can I order stamps in Dubai?",
    answer:
      "Simply contact ZamPrint through WhatsApp, share your requirements and our team will help you with your order.",
  },
];

export default function StampPrintingPage() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-white md:py-28">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#0875E8]/20 px-5 py-2 text-sm font-bold tracking-wider text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
                Stamp Printing
                <span className="block text-[#08B9ED]">
                  in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Make your business documentation more professional
                with custom stamp printing by ZamPrint. We offer
                different stamp solutions for offices, companies
                and everyday business requirements.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20am%20interested%20in%20stamp%20printing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#stamp-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Stamp Types
                </a>
              </div>
            </div>

            {/* STAMP MOCKUP */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-3xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/[0.07] p-8 shadow-2xl backdrop-blur-sm md:p-10">
                <div className="rounded-2xl bg-white p-8 shadow-xl md:p-10">
                  <div className="mx-auto flex h-40 w-40 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#0875E8] to-[#071B3A] shadow-xl">
                    <div className="h-12 w-20 rounded-t-xl bg-[#08B9ED]" />
                    <div className="h-5 w-28 rounded-lg bg-[#08B9ED]" />
                    <div className="h-8 w-24 rounded-b-lg bg-[#0875E8]" />
                  </div>

                  <div className="mt-8 rounded-xl border-2 border-dashed border-[#0875E8]/40 p-5 text-center">
                    <h2 className="text-2xl font-extrabold tracking-wide text-[#071B3A]">
                      ZAMPRINT
                    </h2>
                    <div className="mx-auto my-3 h-1 w-16 rounded-full bg-[#08B9ED]" />
                    <p className="text-sm font-bold tracking-[0.2em] text-[#0875E8]">
                      OFFICIAL STAMP
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      PROFESSIONAL • CUSTOM • QUALITY
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-sm text-slate-300">
                  <span>Custom Stamp Printing</span>
                  <span className="font-bold text-[#08B9ED]">ZAMPRINT</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
              Professional Stamp Solutions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-5xl">
              Professional Stamp Printing Services in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              A professional stamp is an essential tool for many
              businesses and offices. Whether you need a company
              stamp, self-inking stamp or a customized design,
              ZamPrint provides stamp printing solutions to match
              your requirements.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              From everyday office documentation to customized
              company branding, explore our stamp options and
              contact our team to discuss your requirements.
            </p>
          </div>
        </section>

        {/* STAMP TYPES */}
        <section
          id="stamp-types"
          className="bg-[#F4F8FC] px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-5xl">
                Our Stamp Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-[#08B9ED]" />

              <p className="mt-5 leading-7 text-slate-600">
                Discover stamp styles designed for different
                business, office and personal requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {stampTypes.map((stamp) => (
                <div
                  key={stamp.title}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={stamp.image}
                      alt={`${stamp.title} in Dubai`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 h-1 w-12 rounded-full bg-[#08B9ED] transition-all duration-300 group-hover:w-20" />

                    <h3 className="text-xl font-bold text-[#071B3A]">
                      {stamp.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {stamp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
                The ZamPrint Advantage
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-5xl">
                Why Choose ZamPrint for Stamp Printing?
              </h2>

              <div className="mt-5 h-1.5 w-24 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                We understand that every business needs reliable
                and professional printing solutions. Our stamp
                options are designed to help you meet your
                documentation and branding requirements.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-7 text-white shadow-xl md:p-9">
              <h3 className="mb-7 text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] font-bold text-[#071B3A]">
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

        {/* FAQS */}
        <section className="bg-[#F4F8FC] px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
                Got Questions?
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-5xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="space-y-4">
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

                  <p className="mt-4 border-t border-slate-100 pt-4 leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-center text-white md:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Need Custom Stamps for Your Business?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Get in touch with ZamPrint and share your stamp
              printing requirements. We are ready to help you
              find the right solution.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20custom%20stamps."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-lg bg-[#0875E8] px-8 py-4 font-bold text-white shadow-xl transition hover:bg-[#08B9ED]"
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
