
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import logo  from "@/assets/images/dei cut/logo.jpg";
import promotional from "@/assets/images/dei cut/7-12.jpg"
import product from "@/assets/images/vinyl sticker/1-12.jpg"
import custom from "@/assets/images/dei cut/3-1.webp"

export const metadata = {
  title: "Custom Sticker Printing in Dubai | ZamPrint",
  description: "Order custom sticker printing in Dubai from ZamPrint. Personalize stickers for your business, products, packaging, labels and promotional needs.",
  keywords: [
    "custom sticker printing Dubai",
    "custom stickers Dubai",
    "personalized stickers Dubai",
    "business stickers Dubai",
    "custom label printing Dubai",
    "promotional stickers Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/custom-sticker-printing-dubai",
  },
  openGraph: {
    title: "Custom Sticker Printing in Dubai | ZamPrint",
    description: "Order custom sticker printing in Dubai from ZamPrint. Personalize stickers for your business, products, packaging, labels and promotional needs.",
    url: "https://zamprint.net/custom-sticker-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Sticker Printing in Dubai | ZamPrint",
    description: "Order custom sticker printing in Dubai from ZamPrint. Personalize stickers for your business, products, packaging, labels and promotional needs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const stickerTypes = [
  {
    title: "Custom Logo Stickers",
    description:
      "Promote your business identity with custom logo stickers printed with your brand colours and artwork. Ideal for packaging, products and marketing.",
    image: logo,
  },
  {
    title: "Product Label Stickers",
    description:
      "Professional custom product stickers for packaging, branding and product information, designed to give your products an attractive appearance.",
    image: product,
  },
  {
    title: "Promotional Stickers",
    description:
      "Eye-catching promotional stickers for advertising campaigns, business events, giveaways and brand awareness activities.",
    image: promotional,
  },
  {
    title: "Custom Shape Stickers",
    description:
      "Create unique stickers in different custom shapes and sizes according to your artwork, branding requirements and creative ideas.",
    image: custom,
  },
];

const benefits = [
  "Custom designs according to your requirements",
  "High-quality and vibrant printing",
  "Different materials and finishes available",
  "Custom sizes and shapes",
  "Suitable for branding and promotional use",
  "Ideal for products, packaging and advertising",
];

const faqs = [
  {
    question: "Can I order stickers with my own design?",
    answer:
      "Yes, you can share your own logo, artwork or design. Custom stickers can be produced according to your preferred design and requirements.",
  },
  {
    question: "Are custom stickers available in different sizes?",
    answer:
      "Yes, custom stickers can be printed in different sizes and shapes to suit your products, packaging and promotional needs.",
  },
  {
    question: "What materials are available for custom stickers?",
    answer:
      "Different sticker materials may be available depending on your application, including PVC, vinyl and other suitable adhesive materials.",
  },
  {
    question: "Where can custom stickers be used?",
    answer:
      "Custom stickers can be used for product packaging, business branding, bottles, promotional giveaways, shop displays and many other applications.",
  },
];

export default function CustomStickerPrintingDubai() {
  const whatsappLink =
    "https://wa.me/971551837995?text=Hello%20ZamPrint,%20I%20want%20to%20enquire%20about%20custom%20sticker%20printing%20in%20Dubai.";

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
                Custom Sticker{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Get professional custom sticker printing in Dubai with
                attractive designs, vibrant colours and different
                material options. Perfect for business branding,
                product packaging, promotions and advertising.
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
                  Explore Sticker Types
                </a>
              </div>
            </div>

            {/* Custom Sticker Hero Mockup */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8] opacity-20 blur-3xl"></div>

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-[2px] text-[#0875E8]">
                      ZAMPRINT
                    </span>
                    <span className="rounded-full bg-[#E8F7FF] px-3 py-1 text-xs font-bold text-[#0875E8]">
                      CUSTOM STICKERS
                    </span>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="flex aspect-square items-center justify-center rounded-[35%] bg-gradient-to-br from-[#0875E8] to-[#08B9ED] p-4 text-center shadow-lg">
                      <div>
                        <div className="text-4xl font-black text-white">
                          Z
                        </div>
                        <p className="mt-2 text-xs font-bold tracking-widest text-white">
                          YOUR BRAND
                        </p>
                      </div>
                    </div>

                    <div className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-[#08B9ED] bg-slate-50 p-4 text-center">
                      <div>
                        <div className="text-3xl font-black text-[#071B3A]">
                          DIY
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-500">
                          YOUR DESIGN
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

                    <div className="flex aspect-square items-center justify-center rounded-[35%] bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center">
                      <div>
                        <div className="text-3xl font-black text-[#0875E8]">
                          100%
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-600">
                          CUSTOM MADE
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl bg-[#F4F8FC] p-4 text-center">
                    <p className="text-sm font-extrabold tracking-wide text-[#071B3A]">
                      BRING YOUR IDEAS TO LIFE
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Custom Sticker Printing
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
              Custom Sticker Printing Dubai
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Creative Custom Stickers for Your Business and Brand
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

            <p className="mt-7 text-base leading-8 text-slate-600">
              Make your brand more recognizable with custom sticker
              printing by ZamPrint. Custom stickers are a versatile
              printing solution for businesses looking to promote
              their products, improve packaging and create a
              professional brand identity.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need logo stickers, product labels,
              promotional stickers or custom-shaped designs, we offer
              different sticker options to match your requirements.
              Choose your preferred design, size and material for
              your business needs.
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
                Our Custom Sticker Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
                Explore our custom sticker printing solutions for
                business branding, product packaging, marketing and
                promotional applications.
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
                Why Choose ZamPrint for Custom Sticker Printing in Dubai?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

              <p className="mt-7 text-base leading-8 text-slate-600">
                At ZamPrint, we provide printing solutions that help
                businesses present their brands professionally. Our
                custom sticker options are designed to support
                different creative ideas, product branding and
                promotional requirements.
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
              Ready to Create Your Custom Stickers?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
              Contact ZamPrint for custom sticker printing in Dubai.
              Share your ideas and requirements with us to discuss
              the right sticker solution for your business.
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

