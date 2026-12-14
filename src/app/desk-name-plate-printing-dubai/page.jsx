
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import acrylic  from "@/assets/images/desk name/Resize-8-3.jpg";
import sliding from "@/assets/images/desk name/V-4.png"
import metal from "@/assets/images/desk name/Resize-10-1.jpg"
import custom from "@/assets/images/desk name/Resize-4-5.jpg"

export const metadata = {
  title: "Desk Name Plate Printing in Dubai | ZamPrint",
  description: "Get desk name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom desk name plates for offices, desks and professional spaces.",
  keywords: [
    "desk name plate printing Dubai",
    "acrylic desk name plates Dubai",
    "metal desk name plates Dubai",
    "custom desk name plates Dubai",
    "office desk name plates Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/desk-name-plate-printing-dubai",
  },
  openGraph: {
    title: "Desk Name Plate Printing in Dubai | ZamPrint",
    description: "Get desk name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom desk name plates for offices, desks and professional spaces.",
    url: "https://zamprint.net/desk-name-plate-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Desk Name Plate Printing in Dubai | ZamPrint",
    description: "Get desk name plate printing in Dubai from ZamPrint. Choose acrylic, metal and custom desk name plates for offices, desks and professional spaces.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const deskNamePlateTypes = [
  {
    title: "Acrylic Desk Name Plates",
    description:
      "Elegant acrylic desk name plates with a modern finish, ideal for office desks, reception counters and workstations.",
    image: acrylic,
  },
  {
   title: "Sliding Name Plates",
  description:
    "Sliding name plates in Dubai with a practical design for offices, desks and workspaces.",
  image: sliding,
  },
  {
    title: "Metal Desk Name Plates",
    description:
      "Durable metal desk name plates with a premium appearance, perfect for managers, executives and corporate offices.",
    image: metal,
  },
  {
    title: "Custom Desk Name Plates",
    description:
      "Personalized desk name plates with custom names, job titles, company logos, colours and designs.",
    image: custom,
  },
];

const benefits = [
  "Professional designs for offices and workstations",
  "Premium quality materials and finishing",
  "Custom names, titles and company logos",
  "Multiple styles, colours and design options",
  "Suitable for corporate offices and reception desks",
  "Reliable printing and customized solutions",
];

const faqs = [
  {
    question: "What types of desk name plates do you offer?",
    answer:
      "We offer acrylic, wooden, metal and fully customized desk name plates for offices, reception areas and professional workspaces.",
  },
  {
    question: "Can I add my company logo to a desk name plate?",
    answer:
      "Yes, we can customize desk name plates with your company logo, employee name, designation and preferred design.",
  },
  {
    question: "Can I order desk name plates in different sizes?",
    answer:
      "Yes, desk name plates can be customized in different sizes, shapes and styles according to your requirements.",
  },
  {
    question: "Do you provide desk name plate printing in Dubai?",
    answer:
      "Yes, ZamPrint provides customized desk name plate printing solutions in Dubai for businesses, offices and corporate customers.",
  },
];

export default function DeskNamePlatePrintingDubai() {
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
                Desk Name Plate Printing in{" "}
                <span className="text-[#08B9ED]">Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Give your workspace a professional appearance with customized
                desk name plates. ZamPrint creates premium name plates for
                offices, executives, reception desks and corporate environments.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20need%20a%20custom%20desk%20name%20plate%20printing%20quote."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#desk-nameplate-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#071B3A]"
                >
                  Explore Desk Name Plates
                </a>
              </div>
            </div>

            {/* DESK NAME PLATE MOCKUP - REDUCED HEIGHT */}
            <div className="relative mx-auto w-full max-w-lg">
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
                      PROFESSIONAL DESK SIGN
                    </p>

                    <div className="mx-auto mt-5 max-w-sm rounded-lg border border-slate-300 bg-gradient-to-br from-slate-100 to-slate-300 p-1 shadow-[0_15px_25px_rgba(7,27,58,0.2)]">
                      <div className="rounded-md border border-white bg-gradient-to-br from-white to-slate-200 px-5 py-6">
                        <div className="text-2xl font-extrabold tracking-wide text-[#071B3A]">
                          JOHN SMITH
                        </div>
                        <div className="mt-2 text-sm font-semibold tracking-widest text-[#0875E8]">
                          GENERAL MANAGER
                        </div>
                        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#08B9ED]" />
                        <p className="mt-2 text-[10px] font-bold tracking-widest text-slate-500">
                          ZAMPRINT CORPORATE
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
                    PROFESSIONAL DESK NAME PLATES
                  </div>

                  <p className="mt-3 text-center text-[10px] font-semibold tracking-widest text-slate-400">
                    CUSTOMIZED FOR YOUR WORKSPACE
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
              CUSTOM OFFICE SOLUTIONS
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Customized Desk Name Plates for Professional Workspaces
            </h2>
            <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              A professionally designed desk name plate adds identity and
              personality to your workspace. It helps identify employees,
              managers and executives while creating a polished appearance
              for your office.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              At ZamPrint, we provide customized desk name plate printing in
              Dubai with different materials, styles and finishes to match
              your business identity and office environment.
            </p>
          </div>
        </section>

        {/* PRODUCT CARDS */}
        <section
          id="desk-nameplate-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="text-sm font-bold tracking-[0.2em] text-[#0875E8]">
                EXPLORE OUR COLLECTION
              </p>
              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Our Desk Name Plate Printing Options
              </h2>
              <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
              <p className="mt-6 leading-8 text-slate-600">
                Explore our range of desk name plates designed to bring a
                professional touch to offices, reception counters and
                corporate workspaces.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {deskNamePlateTypes.map((item, index) => (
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
                Why Choose ZamPrint for Desk Name Plates?
              </h2>
              <div className="mt-6 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
              <p className="mt-6 leading-8 text-slate-600">
                Your office details represent your business identity. We focus
                on providing customized desk name plates that combine
                professional designs, quality materials and attractive
                finishing for your workspace.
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
              Need Custom Desk Name Plates for Your Office?
            </h2>
            <p className="mt-6 leading-8 text-slate-300">
              Give your workspace a professional identity with customized
              desk name plates from ZamPrint. Contact us today to discuss
              your requirements and get a custom quote.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20would%20like%20to%20order%20custom%20desk%20name%20plates."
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
