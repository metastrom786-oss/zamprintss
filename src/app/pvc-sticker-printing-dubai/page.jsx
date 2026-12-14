
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import transparent from "@/assets/images/pvc sticker/4-11.jpg";
import whitep from "@/assets/images/pvc sticker/white.jpg"
import waterproof from "@/assets/images/pvc sticker/waterproof.jpg"
import custom from "@/assets/images/pvc sticker/2-11.jpg"

export const metadata = {
  title: "PVC Sticker Printing in Dubai | ZamPrint",
  description: "Get high-quality PVC sticker printing in Dubai from ZamPrint. Order custom PVC stickers for product labels, branding, packaging and promotions.",
  keywords: [
    "PVC sticker printing Dubai",
    "custom PVC stickers Dubai",
    "PVC label printing Dubai",
    "waterproof PVC stickers Dubai",
    "PVC sticker printing services Dubai",
    "transparent PVC stickers Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/pvc-sticker-printing-dubai",
  },
  openGraph: {
    title: "PVC Sticker Printing in Dubai | ZamPrint",
    description: "Get high-quality PVC sticker printing in Dubai from ZamPrint. Order custom PVC stickers for product labels, branding, packaging and promotions.",
    url: "https://zamprint.net/pvc-sticker-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PVC Sticker Printing in Dubai | ZamPrint",
    description: "Get high-quality PVC sticker printing in Dubai from ZamPrint. Order custom PVC stickers for product labels, branding, packaging and promotions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const stickerTypes = [
  {
    title: "Custom PVC Stickers",
    description:
      "Custom PVC stickers designed with your brand logo, artwork and message. Ideal for product branding and business promotion.",
    image: custom,
  },
  {
    title: "Transparent PVC Stickers",
    description:
      "Transparent PVC stickers offer a clean and professional appearance, making them suitable for packaging, glass and product branding.",
    image: transparent,
  },
  {
    title: "White PVC Stickers",
    description:
      "High-quality white PVC stickers with vibrant printing, perfect for labels, promotional materials and everyday business use.",
    image: whitep,
  },
  {
    title: "Waterproof PVC Stickers",
    description:
      "Durable waterproof PVC stickers designed to handle moisture and everyday use, suitable for indoor and outdoor applications.",
    image:waterproof,
  },
];

const benefits = [
  "High-quality and sharp printing",
  "Durable PVC sticker material",
  "Custom sizes and shapes available",
  "Vibrant colours and professional finishing",
  "Suitable for indoor and outdoor applications",
  "Ideal for product branding and promotions",
];

const faqs = [
  {
    question: "What are PVC stickers?",
    answer:
      "PVC stickers are printed stickers made from polyvinyl chloride material. They are durable, flexible and suitable for various branding, packaging and promotional applications.",
  },
  {
    question: "Are PVC stickers waterproof?",
    answer:
      "PVC material is generally water-resistant. The level of waterproof protection can depend on the printing and finishing used for your stickers.",
  },
  {
    question: "Can I order custom-sized PVC stickers?",
    answer:
      "Yes, ZamPrint offers PVC stickers in custom sizes and shapes according to your requirements and design.",
  },
  {
    question: "Where can PVC stickers be used?",
    answer:
      "PVC stickers can be used on product packaging, bottles, glass, equipment, promotional materials and many other surfaces, depending on the application.",
  },
];

export default function PVCStickerPrintingDubai() {
  const whatsappLink =
    "https://wa.me/971551837995?text=Hello%20ZamPrint,%20I%20want%20to%20enquire%20about%20PVC%20sticker%20printing%20in%20Dubai.";

  return (
    <>
      <Header />
      <Navbar />

      <main className="overflow-hidden bg-white text-[#071B3A]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 md:py-28">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8] opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#08B9ED] opacity-10 blur-3xl"></div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#08B9ED]/10 px-5 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                PVC Sticker{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Get high-quality PVC sticker printing in Dubai with
                vibrant colours, durable materials and custom designs.
                Perfect for product branding, packaging, promotions and
                business applications.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#sticker-types"
                  className="rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore PVC Sticker Types
                </a>
              </div>
            </div>

            {/* PVC Sticker Hero Mockup */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8] opacity-20 blur-3xl"></div>

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-[2px] text-[#0875E8]">
                      ZAMPRINT
                    </span>
                    <span className="rounded-full bg-[#E8F7FF] px-3 py-1 text-xs font-bold text-[#0875E8]">
                      PVC STICKERS
                    </span>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-[#0875E8] to-[#08B9ED] p-4 text-center shadow-lg">
                      <div>
                        <div className="text-4xl font-black text-white">
                          Z
                        </div>
                        <p className="mt-2 text-xs font-bold tracking-widest text-white">
                          BRAND STICKER
                        </p>
                      </div>
                    </div>

                    <div className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-[#08B9ED] bg-slate-50 p-4 text-center">
                      <div>
                        <div className="text-3xl font-black text-[#071B3A]">
                          PVC
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-500">
                          CUSTOM PRINT
                        </p>
                      </div>
                    </div>

                    <div className="flex aspect-square items-center justify-center rounded-2xl bg-[#071B3A] p-4 text-center">
                      <div>
                        <div className="text-3xl font-black text-[#08B9ED]">
                          ★
                        </div>
                        <p className="mt-2 text-xs font-bold text-white">
                          QUALITY PRINT
                        </p>
                      </div>
                    </div>

                    <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center">
                      <div>
                        <div className="text-3xl font-black text-[#0875E8]">
                          100%
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-600">
                          CUSTOM DESIGN
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl bg-[#F4F8FC] p-4 text-center">
                    <p className="text-sm font-extrabold tracking-wide text-[#071B3A]">
                      MAKE YOUR BRAND STAND OUT
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Custom PVC Sticker Printing
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              PVC Sticker Printing Dubai
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Durable and Custom PVC Stickers for Every Business
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

            <p className="mt-7 text-base leading-8 text-slate-600">
              Give your brand a professional look with custom PVC sticker
              printing by ZamPrint. PVC stickers are a versatile choice
              for businesses looking for attractive and durable printed
              stickers for product labels, packaging, advertising and
              promotional purposes.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              We offer different PVC sticker options with custom sizes,
              shapes and designs to match your branding requirements.
              Whether you need stickers for products, business use or
              marketing campaigns, ZamPrint can help bring your ideas
              to life.
            </p>
          </div>
        </section>

        {/* Sticker Types Section */}
        <section
          id="sticker-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our PVC Sticker Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
                Explore our range of PVC stickers designed for
                branding, packaging, advertising and different business
                applications.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {stickerTypes.map((item, index) => (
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
                    <div className="mb-4 h-1 w-12 rounded-full bg-[#08B9ED] transition-all duration-300 group-hover:w-20"></div>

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

        {/* Benefits Section */}
        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                The ZamPrint Advantage
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
                Why Choose ZamPrint for PVC Sticker Printing in Dubai?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

              <p className="mt-7 text-base leading-8 text-slate-600">
                At ZamPrint, we focus on delivering professional
                printing solutions that help businesses present their
                brands with confidence. Our PVC sticker printing options
                are designed to suit different branding and promotional
                needs.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="mb-8 text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-black text-[#071B3A]">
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

        {/* FAQ Section */}
        <section className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Got Questions?
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#071B3A]">
                    {faq.question}

                    <span className="text-2xl font-light text-[#0875E8] transition-transform duration-300 group-open:rotate-45">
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

        {/* Final CTA Section */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8] opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#08B9ED] opacity-10 blur-3xl"></div>

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-4xl">
              Need Custom PVC Stickers for Your Business?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
              Contact ZamPrint today for PVC sticker printing in Dubai.
              Share your requirements and let us help you find the right
              sticker solution for your business.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex rounded-lg bg-[#0875E8] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
