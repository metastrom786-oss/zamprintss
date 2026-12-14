
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import logo  from "@/assets/images/dei cut/logo.jpg";
import promotional from "@/assets/images/dei cut/7-12.jpg"
import diecut from "@/assets/images/dei cut/8-13.jpg"
import custom from "@/assets/images/dei cut/3-1.webp"

export const metadata = {
  title: "Die Cut Sticker Printing in Dubai | ZamPrint",
  description: "Get custom die cut sticker printing in Dubai from ZamPrint. Create uniquely shaped stickers for logos, product packaging, branding and promotions.",
  keywords: [
    "die cut sticker printing Dubai",
    "custom die cut stickers Dubai",
    "die cut logo stickers Dubai",
    "custom shaped stickers Dubai",
    "die cut vinyl stickers Dubai",
    "die cut sticker printing services Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/die-cut-sticker-printing-dubai",
  },
  openGraph: {
    title: "Die Cut Sticker Printing in Dubai | ZamPrint",
    description: "Get custom die cut sticker printing in Dubai from ZamPrint. Create uniquely shaped stickers for logos, product packaging, branding and promotions.",
    url: "https://zamprint.net/die-cut-sticker-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Die Cut Sticker Printing in Dubai | ZamPrint",
    description: "Get custom die cut sticker printing in Dubai from ZamPrint. Create uniquely shaped stickers for logos, product packaging, branding and promotions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const stickerTypes = [
  {
    title: "Custom Die Cut Stickers",
    description:
      "Custom die cut stickers made according to your logo, artwork and design. Ideal for branding, packaging and promotional purposes.",
    image: custom,
  },
  {
    title: "Logo Die Cut Stickers",
    description:
      "Showcase your business identity with professionally printed logo stickers cut precisely around your brand design.",
    image: logo,
  },
  {
    title: "Die Cut Vinyl Stickers",
    description:
      "Durable die cut vinyl stickers with attractive colours and custom shapes, suitable for branding and product decoration.",
    image: diecut,
  },
  {
    title: "Promotional Die Cut Stickers",
    description:
      "Eye-catching custom-shaped stickers for marketing campaigns, events, giveaways and promotional activities.",
    image:promotional,
  },
];

const benefits = [
  "Custom cutting according to your artwork",
  "High-quality and vibrant printing",
  "Different shapes and sizes available",
  "Professional and attractive finishing",
  "Suitable for branding and promotions",
  "Ideal for packaging, products and giveaways",
];

const faqs = [
  {
    question: "What are die cut stickers?",
    answer:
      "Die cut stickers are custom-shaped stickers cut precisely around the outline of a design, logo or artwork rather than being limited to a standard square or rectangular shape.",
  },
  {
    question: "Can I get die cut stickers in my own design?",
    answer:
      "Yes, you can provide your own logo, artwork or design. Stickers can be cut according to the shape and outline of your design.",
  },
  {
    question: "Are die cut stickers available in different sizes?",
    answer:
      "Yes, custom die cut stickers can be produced in different sizes and shapes according to your requirements.",
  },
  {
    question: "Where can die cut stickers be used?",
    answer:
      "Die cut stickers are commonly used for product packaging, business branding, promotional giveaways, laptops, bottles and many other suitable surfaces.",
  },
];

export default function DieCutStickerPrintingDubai() {
  const whatsappLink =
    "https://wa.me/971551837995?text=Hello%20ZamPrint,%20I%20want%20to%20enquire%20about%20die%20cut%20sticker%20printing%20in%20Dubai.";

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
                Die Cut Sticker{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Get custom die cut sticker printing in Dubai with
                attractive designs, precise cutting and vibrant colours.
                Perfect for business branding, product packaging,
                promotional campaigns and giveaways.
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
                  Explore Die Cut Sticker Types
                </a>
              </div>
            </div>

            {/* Die Cut Sticker Hero Mockup */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8] opacity-20 blur-3xl"></div>

              <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-[2px] text-[#0875E8]">
                      ZAMPRINT
                    </span>
                    <span className="rounded-full bg-[#E8F7FF] px-3 py-1 text-xs font-bold text-[#0875E8]">
                      DIE CUT STICKERS
                    </span>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="flex aspect-square items-center justify-center rounded-[35%] bg-gradient-to-br from-[#0875E8] to-[#08B9ED] p-4 text-center shadow-lg">
                      <div>
                        <div className="text-4xl font-black text-white">
                          Z
                        </div>
                        <p className="mt-2 text-xs font-bold tracking-widest text-white">
                          CUSTOM SHAPE
                        </p>
                      </div>
                    </div>

                    <div className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-[#08B9ED] bg-slate-50 p-4 text-center">
                      <div>
                        <div className="text-3xl font-black text-[#071B3A]">
                          CUT
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-500">
                          PRECISE FINISH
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
                          YOUR DESIGN
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl bg-[#F4F8FC] p-4 text-center">
                    <p className="text-sm font-extrabold tracking-wide text-[#071B3A]">
                      YOUR DESIGN. YOUR SHAPE.
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Custom Die Cut Sticker Printing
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
              Die Cut Sticker Printing Dubai
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Custom-Shaped Stickers That Make Your Brand Stand Out
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

            <p className="mt-7 text-base leading-8 text-slate-600">
              Give your brand a distinctive appearance with custom die
              cut sticker printing by ZamPrint. Unlike standard
              rectangular stickers, die cut stickers are cut around the
              exact outline of your design, creating a unique and
              professional look.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need logo stickers, promotional stickers or
              custom-shaped designs for product packaging, ZamPrint
              offers printing solutions to match your creative and
              business requirements.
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
                Our Die Cut Sticker Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
                Discover custom die cut stickers for business branding,
                product packaging, promotional campaigns and creative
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
                Why Choose ZamPrint for Die Cut Sticker Printing in Dubai?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]"></div>

              <p className="mt-7 text-base leading-8 text-slate-600">
                At ZamPrint, we help businesses create a memorable
                brand identity through professional printing solutions.
                Our custom die cut sticker options give your artwork a
                distinctive shape and an attractive finish for
                different business and promotional needs.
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
              Need Custom Die Cut Stickers for Your Brand?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
              Contact ZamPrint for die cut sticker printing in Dubai.
              Share your design and requirements with us to discuss
              custom shapes, sizes and printing options.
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
