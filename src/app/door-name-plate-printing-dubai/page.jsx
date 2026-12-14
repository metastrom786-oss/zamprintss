
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import acrylic  from "@/assets/images/door name/5-10.jpg";
import stainless from "@/assets/images/door name/V-1.jpg"
import acrylicstan from "@/assets/images/door name/6-10.jpg"
import dobule from "@/assets/images/door name/V-3-3.png"

export const metadata = {
  title: "Door Name Plate Printing in Dubai | ZamPrint",
  description: "Order door name plate printing in Dubai from ZamPrint. Choose acrylic and stainless steel door name plates for homes, offices and businesses.",
  keywords: [
    "door name plate printing Dubai",
    "acrylic door name plates Dubai",
    "stainless steel name plates Dubai",
    "custom door name plates Dubai",
    "door name plates Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/door-name-plate-printing-dubai",
  },
  openGraph: {
    title: "Door Name Plate Printing in Dubai | ZamPrint",
    description: "Order door name plate printing in Dubai from ZamPrint. Choose acrylic and stainless steel door name plates for homes, offices and businesses.",
    url: "https://zamprint.net/door-name-plate-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Door Name Plate Printing in Dubai | ZamPrint",
    description: "Order door name plate printing in Dubai from ZamPrint. Choose acrylic and stainless steel door name plates for homes, offices and businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const namePlateTypes = [
  {
    title: "Acrylic Door Name Plates",
    description:
      "Modern acrylic name plates with a clean and elegant appearance, suitable for homes, offices and commercial spaces.",
    image: acrylic,
  },
  {
    title: "Stainless Steel Name Plates",
    description:
      "Professional stainless steel name plates designed to give doors a stylish, durable and premium finish.",
    image: stainless,
  },
  {
    title: "Acrylic + Stainless Steel Door Name Plates",
  description:
    "Acrylic and stainless steel door name plates in Dubai with a modern and durable finish.",
  image: acrylicstan,
  },
  {
  title: "Double Acrylic Door Name Plates",
  description:
    "Double acrylic door name plates in Dubai with a stylish layered design and premium finish.",
  image: dobule,
  },
];

const benefits = [
  "Custom designs to match your space",
  "Different materials and finishing options",
  "Clear and professional text presentation",
  "Personalized names, numbers and logos",
  "Suitable for homes and commercial spaces",
  "Printing and customization to your requirements",
];

const faqs = [
  {
    question: "What types of door name plates do you offer?",
    answer:
      "We offer different door name plate options, including acrylic, stainless steel, wooden-style and customized designs to suit different preferences and spaces.",
  },
  {
    question: "Can I customize my door name plate?",
    answer:
      "Yes. You can customize your name plate with your preferred name, text, house number, company details, logo, colors and design.",
  },
  {
    question: "Can door name plates be made for offices?",
    answer:
      "Yes. Door name plates can be customized for homes, offices, commercial properties and other spaces according to your requirements.",
  },
  {
    question: "How can I order a door name plate in Dubai?",
    answer:
      "Contact ZamPrint through WhatsApp and share your preferred design, size and requirements. Our team can help you discuss the available options.",
  },
];

export default function DoorNamePlatePrintingPage() {
  const whatsappMessage = encodeURIComponent(
    "Hello ZamPrint, I am interested in Door Name Plate Printing in Dubai. Please share the details."
  );

  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A]">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0875E8]/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#0875E8]/20 px-5 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                Door Name Plate
                <span className="block text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Give your entrance a professional and personalized look with
                custom door name plates. Explore stylish designs for homes,
                offices and commercial spaces with ZamPrint.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/971551837995?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#nameplate-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:bg-white/10"
                >
                  Explore Name Plates
                </a>
              </div>
            </div>

            {/* COMPACT HERO MOCKUP */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-3xl bg-[#0875E8]/20 blur-2xl" />

              <div className="relative rotate-2 rounded-2xl bg-white p-4 shadow-2xl transition duration-500 hover:rotate-0 sm:p-5">
                <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-[#F4F8FC] to-white p-4 sm:p-5">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="text-xl font-black tracking-wide text-[#071B3A]">
                        ZAMPRINT
                      </h3>
                      <p className="mt-1 text-[9px] font-semibold tracking-[2px] text-slate-500">
                        PRINTING SOLUTIONS
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#071B3A] px-3 py-2 text-center text-white">
                      <p className="text-[9px] font-bold tracking-wider">
                        CUSTOM
                      </p>
                      <p className="text-xs font-extrabold">
                        NAME PLATE
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border-2 border-[#D7E0E8] bg-gradient-to-br from-[#071B3A] to-[#164A7B] px-4 py-6 text-center shadow-lg sm:px-5 sm:py-7">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#08B9ED]/60 bg-white/10 text-lg font-bold text-[#08B9ED]">
                      Z
                    </div>

                    <p className="mt-3 text-[9px] font-bold tracking-[3px] text-[#08B9ED]">
                      WELCOME TO
                    </p>

                    <h3 className="mt-2 text-xl font-extrabold tracking-wide text-white sm:text-2xl">
                      YOUR NAME
                    </h3>

                    <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#08B9ED]" />

                    <p className="mt-3 text-[10px] font-semibold tracking-[2px] text-blue-100">
                      HOUSE NO. 125
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-slate-200 p-2.5">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Material
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#071B3A]">
                        Premium Finish
                      </p>
                    </div>

                    <div className="rounded-lg border border-slate-200 p-2.5">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Design
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#071B3A]">
                        Custom Made
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg bg-[#071B3A] p-2.5 text-center text-[9px] font-bold tracking-[2px] text-white">
                    PERSONALIZED NAME PLATES
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-3 rounded-xl bg-[#08B9ED] px-4 py-2.5 text-sm font-bold text-[#071B3A] shadow-xl">
                Custom Name Plates
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Personalized Name Plate Solutions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Custom Door Name Plate Printing in Dubai
            </h2>

            <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              A well-designed door name plate adds identity and character to
              your entrance. Whether you need a name plate for your home,
              apartment, office or commercial property, the right design
              creates a neat and welcoming impression.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              ZamPrint provides customized door name plate solutions in Dubai
              with different styles, materials and finishing options. Choose
              your preferred design and personalize it according to your
              space and requirements.
            </p>
          </div>
        </section>

        {/* NAME PLATE CARDS */}
        <section
          id="nameplate-types"
          className="bg-[#F4F8FC] px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Our Door Name Plate Collection
              </h2>

              <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                Discover different door name plate styles and choose a design
                that complements your home, office or business entrance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {namePlateTypes.map((item) => (
                <div
                  key={item.title}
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
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                The ZamPrint Advantage
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
                Make Your Entrance Stand Out
              </h2>

              <div className="mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-7 leading-8 text-slate-600">
                Your door name plate is one of the first details people notice
                when they visit your home or workplace. A customized design
                helps present your name, identity or business information
                in a clear and attractive way.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                From simple and elegant styles to personalized designs,
                ZamPrint helps you explore name plate options that suit
                your preferences and requirements.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-2xl md:p-10">
              <h3 className="text-2xl font-extrabold">
                The ZamPrint Difference
              </h3>

              <p className="mt-3 leading-7 text-blue-100">
                Personalized name plates with attention to your design needs.
              </p>

              <div className="mt-8 space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] font-bold text-[#071B3A]">
                      ✓
                    </span>

                    <p className="pt-0.5 text-sm leading-6 text-white">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="bg-[#F4F8FC] px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Got Questions?
              </span>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="space-y-5">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#071B3A] marker:hidden">
                    <span>{faq.question}</span>

                    <span className="text-2xl text-[#0875E8] transition-transform duration-300 group-open:rotate-45">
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
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-center text-white md:py-24">
          <div className="mx-auto max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Need Custom Door Name Plates for Your Space?
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Contact ZamPrint to discuss your door name plate requirements.
              Share your preferred design and let us help you create a
              personalized name plate.
            </p>

            <a
              href={`https://wa.me/971551837995?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#0875E8] px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#08B9ED]"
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
