
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import acrylic  from "@/assets/images/wall name/Wall Name5.webp";
import acrylicstan from "@/assets/images/wall name/Wall Name2.webp"
import metal from "@/assets/images/wall name/Wall Name1.webp"
import custom from "@/assets/images/wall name/Wall Name7.webp"

export const metadata = {
  title: "Wall Name Plate Printing in Dubai | ZamPrint",
  description: "Get wall name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom wall name plates for homes, offices and buildings.",
  keywords: [
    "wall name plate printing Dubai",
    "acrylic wall name plates Dubai",
    "metal wall name plates Dubai",
    "custom wall name plates Dubai",
    "wall name plates Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/wall-name-plate-printing-dubai",
  },
  openGraph: {
    title: "Wall Name Plate Printing in Dubai | ZamPrint",
    description: "Get wall name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom wall name plates for homes, offices and buildings.",
    url: "https://zamprint.net/wall-name-plate-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wall Name Plate Printing in Dubai | ZamPrint",
    description: "Get wall name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom wall name plates for homes, offices and buildings.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const wallNamePlateTypes = [
  {
    title: "Acrylic Wall Name Plates",
    description:
      "Modern acrylic wall name plates with a clean and elegant appearance, ideal for homes, offices and commercial interiors.",
    image: acrylic,
  },
  {
    title: "Metal Wall Name Plates",
    description:
      "Stylish metal wall name plates with a premium finish, suitable for offices, reception areas and professional spaces.",
    image: metal,
  },
  {
    title: "Acrylic + Stainless Steel Wall Name Plates",
  description:
    "Acrylic and stainless steel wall name plates in Dubai with a modern and elegant finish.",
  image: acrylicstan,
  },
  {
    title: "Custom Wall Name Plates",
    description:
      "Personalized wall name plates featuring custom text, logos, colours, sizes and designs to match your requirements.",
    image: custom,
  },
];

const benefits = [
  "Personalized designs for different spaces",
  "Multiple material and finishing options",
  "Custom names, text and company logos",
  "Suitable for homes and commercial interiors",
  "Different sizes and design possibilities",
  "Professional printing and customization",
];

const faqs = [
  {
    question: "What types of wall name plates do you offer?",
    answer:
      "We offer acrylic, metal, wooden-style and customized wall name plates for homes, offices, reception areas and commercial spaces.",
  },
  {
    question: "Can I customize the design of my wall name plate?",
    answer:
      "Yes, you can customize your wall name plate with preferred text, names, logos, colours, shapes and design styles.",
  },
  {
    question: "Can wall name plates be made in different sizes?",
    answer:
      "Yes, wall name plates can be customized in different sizes and shapes according to your space and design requirements.",
  },
  {
    question: "Do you provide wall name plate printing in Dubai?",
    answer:
      "Yes, ZamPrint provides customized wall name plate printing solutions in Dubai for residential and commercial requirements.",
  },
];

export default function WallNamePlatePrintingDubai() {
  const whatsappMessage = encodeURIComponent(
    "Hello ZamPrint, I am interested in custom Wall Name Plate Printing in Dubai. Please share the details."
  );

  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-white md:py-28">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <span className="mb-5 inline-block rounded-full border border-[#08B9ED]/40 bg-[#08B9ED]/10 px-5 py-2 text-xs font-bold tracking-[0.2em] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
                Wall Name Plate Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Add a distinctive touch to your walls with customized wall
                name plates. ZamPrint offers personalized name plate
                solutions for homes, offices, reception areas and
                commercial spaces.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/971551837995?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#wall-nameplate-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#071B3A]"
                >
                  Explore Wall Name Plates
                </a>
              </div>
            </div>

            {/* COMPACT WALL NAME PLATE MOCKUP */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 rounded-3xl bg-[#0875E8]/20 blur-3xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-sm md:p-6">
                <div className="rotate-1 rounded-xl bg-white p-5 text-[#071B3A] shadow-xl md:p-6">
                  <div className="flex items-center justify-between border-b-2 border-[#0875E8] pb-3">
                    <span className="text-xl font-black tracking-wider">
                      ZAMPRINT
                    </span>

                    <span className="rounded-full bg-[#EAF5FF] px-3 py-1 text-[10px] font-bold text-[#0875E8]">
                      CUSTOM DESIGN
                    </span>
                  </div>

                  <div className="py-6 text-center">
                    <p className="text-xs font-bold tracking-[0.25em] text-[#0875E8]">
                      WALL NAME PLATE
                    </p>

                    <div className="mx-auto mt-5 max-w-sm rounded-lg border border-slate-300 bg-gradient-to-br from-slate-100 to-slate-300 p-1 shadow-[0_15px_25px_rgba(7,27,58,0.2)]">
                      <div className="rounded-md border border-white bg-gradient-to-br from-[#071B3A] to-[#164A7B] px-5 py-7">
                        <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#08B9ED] bg-white/10 text-lg font-bold text-[#08B9ED]">
                          Z
                        </div>

                        <p className="mt-3 text-[9px] font-bold tracking-[0.25em] text-[#08B9ED]">
                          WELCOME TO
                        </p>

                        <h3 className="mt-2 text-xl font-extrabold tracking-wide text-white">
                          YOUR NAME
                        </h3>

                        <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#08B9ED]" />

                        <p className="mt-3 text-[10px] font-semibold tracking-widest text-blue-100">
                          YOUR SPACE
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex justify-center gap-3">
                      <div className="rounded-lg bg-[#EAF5FF] px-4 py-2 text-center">
                        <p className="text-[10px] font-bold text-[#0875E8]">
                          MATERIAL
                        </p>
                        <p className="mt-1 text-xs font-semibold">Premium</p>
                      </div>

                      <div className="rounded-lg bg-[#EAF5FF] px-4 py-2 text-center">
                        <p className="text-[10px] font-bold text-[#0875E8]">
                          DESIGN
                        </p>
                        <p className="mt-1 text-xs font-semibold">Custom</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#071B3A] px-4 py-2.5 text-center text-xs font-bold tracking-[0.2em] text-white">
                    PERSONALIZED WALL NAME PLATES
                  </div>

                  <p className="mt-3 text-center text-[10px] font-semibold tracking-widest text-slate-400">
                    DESIGNED FOR YOUR SPACE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-[#0875E8]">
              CUSTOM WALL SOLUTIONS
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Customized Wall Name Plates for Every Space
            </h2>

            <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Wall name plates are a simple and effective way to add identity
              and character to your surroundings. Whether used for home
              entrances, office interiors, reception walls or commercial
              spaces, a personalized name plate creates a distinctive look.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              At ZamPrint, we provide customized wall name plate printing in
              Dubai with different materials, designs and finishing options.
              Choose a style that complements your space and reflects your
              personal or business identity.
            </p>
          </div>
        </section>

        {/* PRODUCT CARDS */}
        <section
          id="wall-nameplate-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="text-sm font-bold tracking-[0.2em] text-[#0875E8]">
                EXPLORE OUR COLLECTION
              </p>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Our Wall Name Plate Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Explore our collection of wall name plates, designed for
                stylish entrances, professional offices and personalized
                interior spaces.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {wallNamePlateTypes.map((item, index) => (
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
              <p className="text-sm font-bold tracking-[0.2em] text-[#0875E8]">
                THE ZAMPRINT ADVANTAGE
              </p>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Why Choose ZamPrint for Wall Name Plates?
              </h2>

              <div className="mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Your walls can say more about your home or business with
                thoughtfully designed name plates. We focus on customized
                solutions that combine attractive designs, material choices
                and personalized details.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="mb-7 text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-black text-[#071B3A]">
                      ✓
                    </span>

                    <p className="pt-0.5 text-sm leading-7 text-slate-100">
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
              <p className="text-sm font-bold tracking-[0.2em] text-[#0875E8]">
                GOT QUESTIONS?
              </p>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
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

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-center text-white">
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[#08B9ED]">
              LET'S GET STARTED
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Looking for Custom Wall Name Plates?
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Give your walls a personalized touch with customized name
              plates from ZamPrint. Contact us to discuss your design,
              material and printing requirements.
            </p>

            <a
              href={`https://wa.me/971551837995?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex rounded-lg bg-[#0875E8] px-8 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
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
