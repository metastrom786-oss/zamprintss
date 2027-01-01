import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import acrylicNamePlate from "@/assets/images/wall name/Wall Name2.webp";
import metalNamePlate from "@/assets/images/wall name/Wall-Name-Plate.webp";
import acrylicSteelNamePlate from "@/assets/images/wall name/Wall Name5.webp";
import customNamePlate from "@/assets/images/wall name/Wall Name1.webp";

export const metadata = {
  title: "Home Name Plate Printing in Dubai | ZamPrint",
  description: "Get home name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom home name plates for villas, houses and apartments.",
  keywords: [
    "home name plate printing Dubai",
    "acrylic home name plates Dubai",
    "metal home name plates Dubai",
    "custom home name plates Dubai",
    "house name plates Dubai",
    "house name plate design",
    "name plate for home",
  ],
  alternates: {
    canonical: "https://zamprint.net/home-name-plate-printing-dubai",
  },
  openGraph: {
    title: "Home Name Plate Printing in Dubai | ZamPrint",
    description: "Get home name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom home name plates for villas, houses and apartments.",
    url: "https://zamprint.net/home-name-plate-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Name Plate Printing in Dubai | ZamPrint",
    description: "Get home name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom home name plates for villas, houses and apartments.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const homeNamePlateTypes = [
  {
    title: "Acrylic Home Name Plates",
    description:
      "Elegant acrylic home name plates with modern finishes, perfect for adding a stylish identity to your home entrance.",
    image: acrylicNamePlate,
  },
  {
    title: "Metal Home Name Plates",
    description:
      "Durable metal name plates with a premium appearance, suitable for apartments, villas and residential entrances.",
    image: metalNamePlate,
  },
  {
      title: "Acrylic + Stainless Steel Home Name Plates",
  description:
    "Acrylic and stainless steel home name plates in Dubai with a stylish and elegant finish.",
  image: acrylicSteelNamePlate,
  },
  {
    title: "Custom Home Name Plates",
    description:
      "Personalized home name plates designed with your preferred names, fonts, colors, materials and finishes.",
    image: customNamePlate,
  },
];

const benefits = [
  "Custom designs to match your home entrance and personal style.",
  "Quality materials with attractive and professional finishes.",
  "Clear and elegant lettering for easy readability.",
  "Different sizes, shapes, colors and material options.",
  "Suitable for apartments, villas and residential properties.",
  "Professional printing and customization by ZamPrint.",
];

const faqs = [
  {
    question: "What types of home name plates do you offer?",
    answer:
      "We offer acrylic, metal, wooden and fully customized home name plates in different designs, sizes and finishes.",
  },
  {
    question: "Can I customize my home name plate?",
    answer:
      "Yes! You can customize your home name plate with your family name, preferred text, fonts, colors, shapes and materials.",
  },
  {
    question: "Are home name plates suitable for villas and apartments?",
    answer:
      "Yes, our home name plates are suitable for apartment doors, villa entrances, houses and other residential spaces.",
  },
  {
    question: "How can I order a custom home name plate?",
    answer:
      "Simply contact ZamPrint through WhatsApp and share your preferred design, text and requirements. Our team will help you with the available options.",
  },
];

export default function HomeNamePlatePrintingDubai() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A]">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 lg:py-24">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#08B9ED]/10 px-4 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                Home Name Plate Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Give your home entrance a personal touch with beautifully
                designed custom home name plates. Explore stylish acrylic,
                metal, wooden and personalized name plate options from
                ZamPrint.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20custom%20home%20name%20plates."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#home-nameplate-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:bg-white/10"
                >
                  Explore Home Name Plate Types
                </a>
              </div>
            </div>

            {/* COMPACT HOME NAME PLATE MOCKUP */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-sm md:p-6">
                <div className="rounded-2xl bg-[#E8EEF5] p-5 shadow-inner md:p-6">
                  <div className="rounded-xl border border-slate-300 bg-white p-5 text-center shadow-lg">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#0875E8] text-xl text-white">
                      ⌂
                    </div>

                    <p className="mt-4 text-xs font-semibold tracking-[3px] text-[#0875E8]">
                      WELCOME TO
                    </p>

                    <h2 className="mt-2 text-2xl font-extrabold tracking-wide text-[#071B3A]">
                      OUR HOME
                    </h2>

                    <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#08B9ED]" />

                    <p className="mt-3 text-sm font-medium text-slate-500">
                      A Place Full of Love
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-white py-2 shadow-sm">
                      <p className="text-xs font-bold text-[#071B3A]">
                        Acrylic
                      </p>
                    </div>
                    <div className="rounded-lg bg-white py-2 shadow-sm">
                      <p className="text-xs font-bold text-[#071B3A]">
                        Metal
                      </p>
                    </div>
                    <div className="rounded-lg bg-white py-2 shadow-sm">
                      <p className="text-xs font-bold text-[#071B3A]">
                        Wooden
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-sm font-semibold tracking-wide text-white">
                  PERSONALIZED HOME NAME PLATES
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION SECTION */}
        <section className="px-6 py-20 md:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Name Plate Solutions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Personalized Home Name Plates in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              A beautiful name plate adds a welcoming and personal touch to
              your home. At ZamPrint, we provide customized home name plates
              designed to complement different home entrances and interior
              styles. From modern acrylic designs to elegant metal and wooden
              finishes, you can choose a style that reflects your personality.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need a name plate for your apartment, villa or house,
              ZamPrint helps you create a design with your preferred text,
              colors, materials and finishing options.
            </p>
          </div>
        </section>

        {/* HOME NAME PLATE TYPES */}
        <section
          id="home-nameplate-types"
          className="bg-[#F4F8FC] px-6 py-20 md:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Home Name Plate Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 text-base leading-8 text-slate-600">
                Discover different home name plate styles and choose the
                perfect design for your entrance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {homeNamePlateTypes.map((item, index) => (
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

        {/* BENEFITS SECTION */}
        <section className="px-6 py-20 md:px-10">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                The ZamPrint Advantage
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
                Why Choose ZamPrint for Home Name Plates?
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 text-base leading-8 text-slate-600">
                Your home deserves a name plate that looks welcoming and
                reflects your personal style. ZamPrint offers customized
                designs and different material options to help you create the
                right look for your home entrance.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <div className="mt-7 space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-bold text-[#071B3A]">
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

        {/* FAQ SECTION */}
        <section className="bg-[#F4F8FC] px-6 py-20 md:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Got Questions?
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="space-y-5">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-[#071B3A]">
                    {faq.question}

                    <span className="text-2xl text-[#0875E8] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 md:px-10">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Create Your Custom Home Name Plate Today
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
              Give your home entrance a unique identity with a personalized
              name plate. Contact ZamPrint to discuss your design and printing
              requirements.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20a%20custom%20home%20name%20plate."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-block rounded-lg bg-[#0875E8] px-9 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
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