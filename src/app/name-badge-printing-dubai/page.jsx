
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import acrylic from "@/assets/images/badges/6-18.jpg";
import metal from "@/assets/images/badges/5-17.jpg"
import magnetic from "@/assets/images/badges/2-18.jpg"
import custom from "@/assets/images/badges/9-17.jpg"

export const metadata = {
  title: "Name Badge Printing in Dubai | ZamPrint",
  description: "Get custom name badge printing in Dubai from ZamPrint. Choose acrylic, metal and magnetic name badges for staff, events and businesses.",
  keywords: [
    "name badge printing Dubai",
    "custom name badges Dubai",
    "acrylic name badges Dubai",
    "magnetic name badges Dubai",
    "staff name badges Dubai",
    "name badge Dubai",
    "event badges Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/name-badge-printing-dubai",
  },
  openGraph: {
    title: "Name Badge Printing in Dubai | ZamPrint",
    description: "Get custom name badge printing in Dubai from ZamPrint. Choose acrylic, metal and magnetic name badges for staff, events and businesses.",
    url: "https://zamprint.net/name-badge-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Name Badge Printing in Dubai | ZamPrint",
    description: "Get custom name badge printing in Dubai from ZamPrint. Choose acrylic, metal and magnetic name badges for staff, events and businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const badgeTypes = [
  {
     title: "Custom Name Badges",
  description:
    "Custom name badges in Dubai with personalised names, logos and designs, ideal for staff and corporate events.",
  image: custom,
  },
  {
    title: "Acrylic Name Badges",
    description:
      "Acrylic name badges in Dubai with a stylish finish, perfect for offices, reception staff and businesses.",
    image: acrylic,
  },
  {
    title: "Metal Name Badges",
    description:
      "Metal name badges in Dubai with a premium appearance, suitable for corporate staff and professional teams.",
    image: metal,
  },
  {
    title: "Magnetic Name Badges",
    description:
      "Magnetic name badges in Dubai with convenient attachment, ideal for uniforms, offices and customer-facing staff.",
    image: magnetic,
  },
];

const benefits = [
  "Custom names, job titles and company logos",
  "Professional designs for business identification",
  "Quality materials and clear printing",
  "Different styles and finishing options",
  "Suitable for offices, hotels, retail and events",
  "Custom solutions for individual and bulk orders",
];

const faqs = [
  {
    question: "What types of name badges do you offer?",
    answer:
      "We offer PVC, acrylic, metal and magnetic name badges with different styles and customisation options.",
  },
  {
    question: "Can I print my company logo on name badges?",
    answer:
      "Yes, you can add your company logo, employee name, job title and other branding details to your name badges.",
  },
  {
    question: "Do you offer magnetic name badges?",
    answer:
      "Yes, magnetic name badges are available for convenient attachment to uniforms and clothing without using pins.",
  },
  {
    question: "Can I order name badges in bulk?",
    answer:
      "Yes, you can request name badges in bulk for employees, office teams, exhibitions and corporate events.",
  },
  {
    question: "Can I customise the design of my name badges?",
    answer:
      "Yes, name badges can be customised with your preferred colours, logo, names, titles, shapes and finishes.",
  },
  {
    question: "How can I get a quote for name badge printing in Dubai?",
    answer:
      "Contact ZamPrint through WhatsApp with your requirements, quantity and design details to request a custom quote.",
  },
];

export default function NameBadgePrintingDubai() {
  const whatsappLink =
    "https://wa.me/971551837995?text=Hello%20ZamPrint,%20I%20am%20interested%20in%20custom%20name%20badge%20printing%20in%20Dubai.";

  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A] text-white">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
            <div>
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[#08B9ED]">
                Professional Printing Solutions
              </p>

              <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
                Custom Name Badge
                <span className="block text-[#08B9ED]">
                  Printing in Dubai
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Professional custom name badges featuring employee names,
                company logos and job titles. Discover quality name badge
                printing solutions for offices, businesses and events in Dubai.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#badge-types"
                  className="rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Name Badge Types
                </a>
              </div>
            </div>

            {/* HERO MOCKUP */}
            <div className="relative mx-auto flex w-full max-w-lg items-center justify-center py-8">
              <div className="absolute h-80 w-80 rounded-full bg-[#0875E8]/20 blur-3xl" />

              <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-9">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#08B9ED]">
                    ZamPrint
                  </span>
                  <span className="rounded-full bg-[#08B9ED]/15 px-3 py-1 text-xs font-semibold text-[#08B9ED]">
                    NAME BADGE
                  </span>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-[#071B3A] text-2xl font-black text-[#08B9ED]">
                    Z
                  </div>

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0875E8]">
                    Professional Staff
                  </p>

                  <h2 className="mt-3 text-2xl font-extrabold text-[#071B3A] sm:text-3xl">
                    JOHN SMITH
                  </h2>

                  <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#08B9ED]" />

                  <p className="mt-3 text-sm font-medium text-slate-500">
                    SALES MANAGER
                  </p>

                  <p className="mt-5 text-xs font-semibold tracking-wider text-slate-400">
                    CUSTOM CORPORATE NAME BADGE
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#08B9ED]" />
                  <span className="text-xs font-medium tracking-wider text-slate-300">
                    CUSTOM DESIGN • QUALITY FINISH
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
              Custom Name Badge Solutions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Professional Name Badge Printing in Dubai
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Give your team a professional identity with custom printed name
              badges from ZamPrint. We provide personalised name badges
              featuring employee names, job titles and company logos for
              businesses, offices, hotels, retail stores and corporate events.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Choose from different materials, styles and attachment options
              to create name badges that match your brand identity and
              professional requirements.
            </p>
          </div>
        </section>

        {/* NAME BADGE CARDS */}
        <section
          id="badge-types"
          className="bg-[#F4F8FC] px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
                Explore Our Collection
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Name Badge Collection
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
                Explore our range of custom name badges designed for
                professional identification, business branding and events.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {badgeTypes.map((item) => (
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
        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
                The ZamPrint Advantage
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
                Why Choose ZamPrint for Name Badge Printing?
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-7 text-base leading-8 text-slate-600">
                At ZamPrint, we focus on creating professional name badges
                that help businesses identify their teams and maintain a
                consistent brand image. Our custom solutions are suitable
                for different industries and business requirements.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 text-white shadow-xl md:p-10">
              <h3 className="mb-7 text-2xl font-bold">
                The ZamPrint Difference
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-bold text-[#071B3A]">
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

        {/* FAQS */}
        <section className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0875E8]">
                Got Questions?
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#071B3A]">
                    {faq.question}

                    <span className="text-2xl font-normal text-[#0875E8] transition-transform duration-300 group-open:rotate-45">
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
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 text-center text-white">
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#08B9ED]">
              Let's Get Started
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-4xl">
              Get Custom Name Badges Printed in Dubai
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
              Looking for professional name badges for your business or
              team? Contact ZamPrint today to discuss your requirements
              and get a custom printing quote.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex rounded-lg bg-[#0875E8] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#08B9ED]"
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
