
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import transparent from "@/assets/images/vinyl sticker/1-12.jpg";
import outdoor from "@/assets/images/vinyl sticker/outdoor.jpg"
import printed from "@/assets/images/vinyl sticker/Printed.jpg"
import custom from "@/assets/images/vinyl sticker/5-11.jpg"

export const metadata = {
  title: "Vinyl Sticker Printing in Dubai | ZamPrint",
  description: "Order professional vinyl sticker printing in Dubai from ZamPrint. Get custom vinyl stickers for business branding, shop displays and promotions.",
  keywords: [
    "vinyl sticker printing Dubai",
    "custom vinyl stickers Dubai",
    "vinyl printing services Dubai",
    "waterproof vinyl stickers Dubai",
    "vinyl labels Dubai",
    "outdoor vinyl stickers Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/vinyl-sticker-printing-dubai",
  },
  openGraph: {
    title: "Vinyl Sticker Printing in Dubai | ZamPrint",
    description: "Order professional vinyl sticker printing in Dubai from ZamPrint. Get custom vinyl stickers for business branding, shop displays and promotions.",
    url: "https://zamprint.net/vinyl-sticker-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinyl Sticker Printing in Dubai | ZamPrint",
    description: "Order professional vinyl sticker printing in Dubai from ZamPrint. Get custom vinyl stickers for business branding, shop displays and promotions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const stickerTypes = [
  {
    title: "Custom Vinyl Stickers",
    description:
      "Custom vinyl stickers printed with your brand logo, artwork and message. Perfect for business branding, promotions and product decoration.",
    image: custom,
  },
  {
    title: "Transparent Vinyl Stickers",
    description:
      "Transparent vinyl stickers provide a clean and modern look for glass surfaces, packaging, shop windows and product branding.",
    image: transparent,
  },
  {
    title: "Printed Vinyl Stickers",
    description:
      "Professionally printed vinyl stickers with vibrant colours and attractive designs for advertising, marketing and business use.",
    image: printed,
  },
  {
    title: "Outdoor Vinyl Stickers",
    description:
      "Durable vinyl stickers suitable for outdoor branding, promotional displays, windows and other advertising applications.",
    image: outdoor,
  },
];

const benefits = [
  "High-quality and vibrant printing",
  "Durable vinyl sticker material",
  "Custom sizes and shapes available",
  "Professional finishing options",
  "Suitable for indoor and outdoor applications",
  "Ideal for branding, advertising and promotions",
];

const faqs = [
  {
    question: "What are vinyl stickers?",
    answer:
      "Vinyl stickers are printed adhesive stickers made from vinyl material. They are commonly used for branding, advertising, product decoration and promotional purposes.",
  },
  {
    question: "Are vinyl stickers suitable for outdoor use?",
    answer:
      "Yes, suitable vinyl materials and finishing options can be used for outdoor applications. The expected durability depends on the material, finishing and exposure conditions.",
  },
  {
    question: "Can I order custom-shaped vinyl stickers?",
    answer:
      "Yes, vinyl stickers can be produced in custom shapes and sizes according to your artwork and requirements.",
  },
  {
    question: "Where can vinyl stickers be used?",
    answer:
      "Vinyl stickers can be used on shop windows, vehicles, product packaging, glass surfaces, promotional displays and many other suitable surfaces.",
  },
];

export default function VinylStickerPrintingDubai() {
  const whatsappLink =
    "https://wa.me/971551837995?text=Hello%20ZamPrint,%20I%20want%20to%20enquire%20about%20vinyl%20sticker%20printing%20in%20Dubai.";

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
                Vinyl Sticker{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Get professional vinyl sticker printing in Dubai with
                vibrant colours, durable materials and custom designs.
                Ideal for business branding, advertising, product
                decoration and promotional applications.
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
                  Explore Vinyl Sticker Types
                </a>
              </div>
            </div>

            {/* Vinyl Sticker Hero Mockup */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8] opacity-20 blur-3xl"></div>

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-[2px] text-[#0875E8]">
                      ZAMPRINT
                    </span>
                    <span className="rounded-full bg-[#E8F7FF] px-3 py-1 text-xs font-bold text-[#0875E8]">
                      VINYL STICKERS
                    </span>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-[#0875E8] to-[#08B9ED] p-4 text-center shadow-lg">
                      <div>
                        <div className="text-4xl font-black text-white">
                          V
                        </div>
                        <p className="mt-2 text-xs font-bold tracking-widest text-white">
                          VINYL PRINT
                        </p>
                      </div>
                    </div>

                    <div className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-[#08B9ED] bg-slate-50 p-4 text-center">
                      <div>
                        <div className="text-3xl font-black text-[#071B3A]">
                          360°
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-500">
                          CUSTOM DESIGN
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
                          PRO
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-600">
                          BRANDING
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl bg-[#F4F8FC] p-4 text-center">
                    <p className="text-sm font-extrabold tracking-wide text-[#071B3A]">
                      MAKE YOUR BRAND STAND OUT
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Custom Vinyl Sticker Printing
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
              Vinyl Sticker Printing Dubai
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Professional Vinyl Stickers for Branding and Advertising
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

            <p className="mt-7 text-base leading-8 text-slate-600">
              Make your business stand out with custom vinyl sticker
              printing by ZamPrint. Vinyl stickers are a versatile
              solution for businesses looking for attractive printed
              graphics for branding, advertising, packaging and
              promotional purposes.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              From custom brand stickers to outdoor promotional graphics,
              we offer different vinyl sticker options in custom sizes
              and designs to suit your requirements. Choose a suitable
              sticker solution for your business and marketing needs.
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
                Our Vinyl Sticker Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
                Explore our vinyl sticker options for business branding,
                product decoration, advertising and promotional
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
                Why Choose ZamPrint for Vinyl Sticker Printing in Dubai?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

              <p className="mt-7 text-base leading-8 text-slate-600">
                At ZamPrint, we focus on professional printing solutions
                that help businesses communicate their brand identity.
                Our vinyl sticker options are designed to support
                different creative, advertising and branding
                requirements.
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
              Looking for Custom Vinyl Stickers?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
              Contact ZamPrint for vinyl sticker printing in Dubai.
              Share your design and requirements with us to discuss the
              right sticker solution for your business.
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
