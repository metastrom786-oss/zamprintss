
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import acrylic  from "@/assets/images/office name/V-3-1.png";
import acrylicstan from "@/assets/images/office name/V-2-1.png"
import metal from "@/assets/images/office name/2.jpg"
import custom from "@/assets/images/office name/V-1-1.png"

export const metadata = {
  title: "Office Name Plate Printing in Dubai | ZamPrint",
  description: "Get office name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom office name plates for companies and workplaces.",
  keywords: [
    "office name plate printing Dubai",
    "acrylic office name plates Dubai",
    "metal office name plates Dubai",
    "custom office name plates Dubai",
    "office name plates Dubai",
    "acrylic name board Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/office-name-plate-printing-dubai",
  },
  openGraph: {
    title: "Office Name Plate Printing in Dubai | ZamPrint",
    description: "Get office name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom office name plates for companies and workplaces.",
    url: "https://zamprint.net/office-name-plate-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Office Name Plate Printing in Dubai | ZamPrint",
    description: "Get office name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom office name plates for companies and workplaces.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const officeNamePlateTypes = [
  {
    title: "Acrylic Office Name Plates",
    description:
      "Modern acrylic office name plates with a clean and professional appearance, ideal for office doors, cabins and workspaces.",
    image: acrylic,
  },
  {
    title: "Metal Office Name Plates",
    description:
      "Premium metal name plates designed to give office entrances, meeting rooms and professional spaces an elegant look.",
    image: metal,
  },
  {
     title: "Acrylic + Stainless Steel Office Name Plates",
  description:
    "Acrylic and stainless steel office name plates in Dubai with a modern and professional finish.",
  image: acrylicstan,
  },
  {
    title: "Custom Office Name Plates",
    description:
      "Personalized office name plates featuring your company name, employee details, logo, preferred colors and design.",
    image: custom,
  },
];

const benefits = [
  "Customized designs to match your office branding and interior.",
  "Different materials, sizes, shapes and finishing options.",
  "Clear and professional lettering for easy identification.",
  "Suitable for office doors, cabins, reception areas and meeting rooms.",
  "Company logos and personalized details can be incorporated.",
  "Professional customization solutions from ZamPrint.",
];

const faqs = [
  {
    question: "What types of office name plates do you offer?",
    answer:
      "We offer acrylic, metal, wooden and customized office name plates in different designs, sizes and finishes.",
  },
  {
    question: "Can I add my company logo to an office name plate?",
    answer:
      "Yes! You can include your company logo, business name, employee name, designation and other preferred details.",
  },
  {
    question: "Where can office name plates be used?",
    answer:
      "Office name plates are suitable for cabin doors, employee desks, meeting rooms, reception areas and other professional spaces.",
  },
  {
    question: "How can I order office name plates in Dubai?",
    answer:
      "Contact ZamPrint through WhatsApp and share your design ideas, quantity and requirements. Our team will help you with the available customization options.",
  },
];

export default function OfficeNamePlatePrintingDubai() {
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
                Office Name Plate Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Give your workplace a professional identity with customized
                office name plates. Explore acrylic, metal, wooden and
                personalized name plate options designed for offices,
                cabins and commercial spaces.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20custom%20office%20name%20plates."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#office-nameplate-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:bg-white/10"
                >
                  Explore Office Name Plate Types
                </a>
              </div>
            </div>

            {/* COMPACT OFFICE NAME PLATE MOCKUP */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-sm md:p-6">
                <div className="rounded-2xl bg-[#E8EEF5] p-5 shadow-inner md:p-6">
                  <div className="rounded-xl border border-slate-300 bg-white p-5 text-center shadow-lg">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#0875E8] text-lg font-bold text-white">
                      Z
                    </div>

                    <p className="mt-3 text-xs font-semibold tracking-[3px] text-[#0875E8]">
                      OFFICE
                    </p>

                    <h2 className="mt-2 text-2xl font-extrabold tracking-wide text-[#071B3A]">
                      MANAGEMENT
                    </h2>

                    <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#08B9ED]" />

                    <p className="mt-3 text-sm font-medium text-slate-500">
                      Professional Workspace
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
                  CUSTOM OFFICE NAME PLATES
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION SECTION */}
        <section className="px-6 py-20 md:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Office Signage Solutions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Professional Office Name Plates in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Office name plates help create an organized and professional
              working environment. They make it easier to identify offices,
              employee cabins, meeting rooms and different departments while
              adding a polished appearance to your workplace.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              At ZamPrint, we offer customized office name plate printing in
              Dubai with different material and design options. Whether you
              need a company name plate, an employee name plate or signage
              for your office cabin, you can customize it according to your
              branding and requirements.
            </p>
          </div>
        </section>

        {/* OFFICE NAME PLATE TYPES */}
        <section
          id="office-nameplate-types"
          className="bg-[#F4F8FC] px-6 py-20 md:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Office Name Plate Printing Options
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 text-base leading-8 text-slate-600">
                Explore our range of office name plates and choose a style
                that complements your workplace.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {officeNamePlateTypes.map((item, index) => (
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
                Why Choose ZamPrint for Office Name Plates?
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 text-base leading-8 text-slate-600">
                A well-designed office name plate adds clarity and
                professionalism to your workspace. ZamPrint provides
                customizable name plate solutions to complement your office
                interiors and business identity.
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
              Give Your Workplace a Professional Identity
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
              Create customized office name plates that reflect your business
              identity. Contact ZamPrint to discuss your printing requirements.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20to%20order%20custom%20office%20name%20plates."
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
