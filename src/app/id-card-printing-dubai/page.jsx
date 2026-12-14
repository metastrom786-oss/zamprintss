
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import pvc from "@/assets/images/id card/pvc.jpg";
import employ from "@/assets/images/id card/employ.jpg"
import visit from "@/assets/images/id card/visit.jpg"
import custom from "@/assets/images/id card/custom.jpg"

export const metadata = {
  title: "ID Card Printing in Dubai | Custom ID Cards - ZamPrint",
  description: "Order ID card printing in Dubai from ZamPrint. Get PVC, employee, visitor and custom printed ID cards for companies, schools and events.",
  keywords: [
    "id card printing Dubai",
    "PVC ID cards Dubai",
    "employee ID cards Dubai",
    "custom ID card printing Dubai",
    "visitor ID cards Dubai",
    "ID cards Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/id-card-printing-dubai",
  },
  openGraph: {
    title: "ID Card Printing in Dubai | Custom ID Cards - ZamPrint",
    description: "Order ID card printing in Dubai from ZamPrint. Get PVC, employee, visitor and custom printed ID cards for companies, schools and events.",
    url: "https://zamprint.net/id-card-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ID Card Printing in Dubai | Custom ID Cards - ZamPrint",
    description: "Order ID card printing in Dubai from ZamPrint. Get PVC, employee, visitor and custom printed ID cards for companies, schools and events.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const idCardTypes = [
  {
    title: "PVC ID Cards",
    description:
      "Durable PVC identification cards for employees, businesses, organizations and everyday identification needs.",
    image: pvc,
  },
  {
    title: "Employee ID Cards",
    description:
      "Professional employee identification cards featuring company logos, employee details and staff information.",
    image: employ,
  },
  {
    title: "Visitor ID Cards",
    description:
      "Customized visitor identification cards for offices, corporate buildings, events and business premises.",
    image: visit,
  },
  {
    title: "Custom Printed ID Cards",
    description:
      "Personalized ID cards designed with your preferred layout, branding, photographs and identification details.",
    image: custom,
  },
];

const benefits = [
  "Custom designs featuring your company logo and branding.",
  "Suitable for employees, visitors and organizations.",
  "Professional layouts with personalized identification details.",
  "Practical identification solutions for offices and businesses.",
  "Different customization options to match your requirements.",
  "Printing solutions tailored to your organization's needs.",
];

const faqs = [
  {
    question: "Do you offer ID card printing in Dubai?",
    answer:
      "Yes, ZamPrint offers customized ID card printing solutions in Dubai for businesses, offices, organizations, employees and visitors.",
  },
  {
    question: "Can I print employee details and photos on ID cards?",
    answer:
      "Yes, ID cards can be customized with employee names, photographs, job titles, company logos and other required identification details.",
  },
  {
    question: "What types of ID cards can I order?",
    answer:
      "You can request PVC ID cards, employee ID cards, visitor ID cards and custom printed ID cards according to your requirements.",
  },
  {
    question: "How can I get a quote for ID card printing?",
    answer:
      "Contact ZamPrint through WhatsApp and share your design, quantity and printing requirements. Our team will assist you with a suitable quotation.",
  },
];

export default function IDCardPrintingDubai() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A]">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#08B9ED]/10 px-5 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                ID Card{" "}
                <span className="text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Create professional identification cards with
                ZamPrint. We provide customized ID card printing
                solutions for employees, visitors, offices,
                organizations and businesses.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20ID%20Card%20Printing%20in%20Dubai."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#id-card-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore ID Card Types
                </a>
              </div>
            </div>

            {/* ID CARD MOCKUP */}
            <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />

              <div className="relative w-full rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-sm">
                <div className="rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 p-7">
                  <div className="mx-auto flex h-64 w-full max-w-xs items-center justify-center">
                    <svg
                      viewBox="0 0 320 300"
                      className="h-full w-full drop-shadow-2xl"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="66"
                        y="25"
                        width="188"
                        height="250"
                        rx="15"
                        fill="#071B3A"
                        stroke="#06152e"
                        strokeWidth="5"
                      />

                      <rect
                        x="78"
                        y="38"
                        width="164"
                        height="224"
                        rx="9"
                        fill="#F4F8FC"
                      />

                      <rect
                        x="78"
                        y="38"
                        width="164"
                        height="45"
                        rx="8"
                        fill="#0875E8"
                      />

                      <text
                        x="160"
                        y="66"
                        textAnchor="middle"
                        fill="white"
                        fontSize="15"
                        fontWeight="bold"
                        letterSpacing="2"
                      >
                        YOUR BRAND
                      </text>

                      <circle
                        cx="160"
                        cy="130"
                        r="33"
                        fill="#cbd5e1"
                      />

                      <circle
                        cx="160"
                        cy="119"
                        r="13"
                        fill="#64748b"
                      />

                      <path
                        d="M135 151 Q160 122 185 151 L185 160 L135 160 Z"
                        fill="#64748b"
                      />

                      <text
                        x="160"
                        y="188"
                        textAnchor="middle"
                        fill="#071B3A"
                        fontSize="13"
                        fontWeight="bold"
                      >
                        EMPLOYEE NAME
                      </text>

                      <text
                        x="160"
                        y="205"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="10"
                      >
                        Marketing Executive
                      </text>

                      <path
                        d="M105 220 L215 220"
                        stroke="#08B9ED"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />

                      <text
                        x="160"
                        y="240"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="9"
                      >
                        ID: 000123
                      </text>
                    </svg>
                  </div>

                  <p className="mt-3 text-center text-sm font-bold tracking-[3px] text-[#071B3A]">
                    PROFESSIONAL ID CARD PRINTING
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between px-2 text-sm text-slate-300">
                  <span>Custom Identification</span>
                  <span className="text-[#08B9ED]">Professional Finish</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Identification Printing
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Professional ID Card Printing in Dubai for Businesses
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Identification cards help businesses and organizations
              maintain a professional identity and make employee
              identification easier. ZamPrint offers customized ID
              card printing solutions for offices, companies and
              different organizations.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              From employee and visitor cards to personalized PVC
              identification cards, create professional ID cards
              with your preferred branding, photographs and details.
            </p>
          </div>
        </section>

        {/* ID CARD CARDS */}
        <section
          id="id-card-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our ID Card Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
                Explore customized identification cards for employees,
                visitors, businesses and organizations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {idCardTypes.map((item, index) => (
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
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                The ZamPrint Advantage
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
                Why Choose ZamPrint for ID Card Printing?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-7 leading-8 text-slate-600">
                Give your employees and organization a professional
                identity with customized ID cards from ZamPrint.
                We focus on your branding, layout and identification
                requirements to create suitable printing solutions.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="mb-7 text-2xl font-bold">
                The ZamPrint Difference
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-extrabold text-[#071B3A]">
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

        {/* FAQ */}
        <section className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Got Questions?
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />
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

                  <p className="mt-5 border-t border-slate-100 pt-4 text-sm leading-8 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20">
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-4xl">
              Ready to Print Your Custom ID Cards?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Share your ID card design and printing requirements
              with ZamPrint. Contact our team today to discuss your
              project and get a custom quotation.
            </p>

            <a
              href="https://wa.me/971551837995?text=Hello%20ZamPrint%2C%20I%20want%20a%20quote%20for%20ID%20Card%20Printing%20in%20Dubai."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-block rounded-lg bg-[#0875E8] px-9 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
            >
              Get a Free Quote on WhatsApp →
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
