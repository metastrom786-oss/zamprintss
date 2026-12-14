
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import onecolor from "@/assets/images/voucher/onecolor-1-1.jpg";
import twocolor from "@/assets/images/voucher/twocolor-1-1.jpg" 
import onetwocolor from "@/assets/images/voucher/onecolor-1-2.jpg"
import twoonecolor from "@/assets/images/voucher/twocolor-1-2.jpg"

export const metadata = {
  title: "Payment Voucher Printing in Dubai | ZamPrint",
  description: "Order payment voucher printing in Dubai from ZamPrint. Choose one color and two color payment vouchers for business payments and accounts.",
  keywords: [
    "payment voucher printing Dubai",
    "voucher printing Dubai",
    "custom payment vouchers Dubai",
    "payment voucher book Dubai",
    "business vouchers Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/payment-voucher-printing-dubai",
  },
  openGraph: {
    title: "Payment Voucher Printing in Dubai | ZamPrint",
    description: "Order payment voucher printing in Dubai from ZamPrint. Choose one color and two color payment vouchers for business payments and accounts.",
    url: "https://zamprint.net/payment-voucher-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Payment Voucher Printing in Dubai | ZamPrint",
    description: "Order payment voucher printing in Dubai from ZamPrint. Choose one color and two color payment vouchers for business payments and accounts.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const voucherTypes = [
  {
      title: "One Color Printing 1+1",
  image: onecolor,
  description:
    "One color 1+1 voucher printing in Dubai for organized business transactions and records.",
  },
  {
      title: "Two Color Printing 1+1",
  image: twocolor,
  description:
    "Two color 1+1 voucher printing in Dubai for organized business transactions and records.",
  },
  {
      title: "One Color Printing 1+2",
  image: onetwocolor,
  description:
    "One color 1+2 voucher printing in Dubai for organized business transactions and records.",
  },
  {
      title: "Two Color Printing 1+2",
  image: twoonecolor,
  description:
    "Two color 1+2 voucher printing in Dubai for organized business transactions and records.",
  },
];

const benefits = [
  "Customized layouts for your business",
  "Professional and organized documentation",
  "Company logo and branding options",
  "Suitable for different business requirements",
  "Clear and practical voucher designs",
  "Professional printing support from ZamPrint",
];

const faqs = [
  {
    question: "What is a payment voucher?",
    answer:
      "A payment voucher is a business document used to record money or payments made by a company or organization.",
  },
  {
    question: "Can I add my company logo to payment vouchers?",
    answer:
      "Yes! You can share your company logo, business name and other details to create customized branded payment vouchers.",
  },
  {
    question: "Can I customize the voucher layout?",
    answer:
      "Yes, the voucher layout can be customized according to your business requirements and preferred information fields.",
  },
  {
    question: "How can I order payment voucher printing in Dubai?",
    answer:
      "Contact ZamPrint through WhatsApp, share your voucher requirements and our team will assist you with your order.",
  },
];

export default function PaymentVoucherPrintingPage() {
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
                Payment Voucher
                <span className="block text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Keep your business payments organized with professionally
                printed payment vouchers by ZamPrint. Get customized voucher
                designs featuring your company details and branding.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20am%20interested%20in%20payment%20voucher%20printing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#voucher-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Voucher Types
                </a>
              </div>
            </div>

            {/* VOUCHER MOCKUP */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-3xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/[0.07] p-8 shadow-2xl backdrop-blur-sm md:p-10">
                <div className="rotate-1 rounded-xl bg-white p-7 text-[#071B3A] shadow-xl md:p-9">
                  <div className="flex items-center justify-between border-b-2 border-[#0875E8] pb-5">
                    <div>
                      <h2 className="text-xl font-extrabold tracking-wide">
                        ZAMPRINT
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        BUSINESS DOCUMENTS
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#0875E8] px-3 py-2 text-xs font-bold text-white">
                      VOUCHER
                    </div>
                  </div>

                  <h3 className="mt-7 text-center text-xl font-extrabold tracking-wider text-[#0875E8]">
                    PAYMENT VOUCHER
                  </h3>

                  <div className="mt-7 space-y-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-slate-600">
                        Voucher No:
                      </span>
                      <span className="w-32 border-b border-slate-300" />
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-slate-600">
                        Date:
                      </span>
                      <span className="w-32 border-b border-slate-300" />
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-slate-600">
                        Paid To:
                      </span>
                      <span className="w-32 border-b border-slate-300" />
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-slate-600">
                        Amount:
                      </span>
                      <span className="w-32 border-b border-slate-300" />
                    </div>
                  </div>

                  <div className="mt-8 border-t border-slate-200 pt-5">
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Authorized Signature</span>
                      <span>Company Stamp</span>
                    </div>

                    <div className="mt-8 flex justify-between">
                      <span className="h-5 w-28 border-b border-slate-300" />
                      <span className="h-5 w-28 border-b border-slate-300" />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-sm text-slate-300">
                  <span>Custom Voucher Printing</span>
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
              Business Printing Solutions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-5xl">
              Professional Payment Voucher Printing Services in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Payment vouchers help businesses maintain clear records
              of payments and financial transactions. A well-designed
              voucher makes everyday documentation more organized
              and professional.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              At ZamPrint, we provide customized payment voucher
              printing options for businesses in Dubai. Add your
              company logo, business details and preferred information
              fields to create vouchers that suit your needs.
            </p>
          </div>
        </section>

        {/* VOUCHER TYPES */}
        <section
          id="voucher-types"
          className="bg-[#F4F8FC] px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-5xl">
                Our Payment Voucher Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-[#08B9ED]" />

              <p className="mt-5 leading-7 text-slate-600">
                Explore professional voucher styles for your
                business documentation and branding requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {voucherTypes.map((voucher) => (
                <div
                  key={voucher.title}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={voucher.image}
                      alt={`${voucher.title} printing in Dubai`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 h-1 w-12 rounded-full bg-[#08B9ED] transition-all duration-300 group-hover:w-20" />

                    <h3 className="text-xl font-bold text-[#071B3A]">
                      {voucher.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {voucher.description}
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
                Why Choose ZamPrint for Payment Voucher Printing?
              </h2>

              <div className="mt-5 h-1.5 w-24 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Your business documents represent your company.
                We help you create professional payment vouchers
                that keep important transaction details organized
                while reflecting your business identity.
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
              Need Custom Payment Vouchers for Your Business?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Contact ZamPrint and share your voucher printing
              requirements. Our team is ready to help you find
              the right solution for your business.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20payment%20voucher%20printing."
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
