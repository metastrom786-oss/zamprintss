
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import plastic from "@/assets/images/pen/6-6.jpg";
import metal from "@/assets/images/pen/2-6.jpg"
import executive from "@/assets/images/pen/1-7.jpg"
import custom from "@/assets/images/pen/3-7.jpg"

export const metadata = {
  title: "Pen Printing in Dubai | Custom Pens - ZamPrint",
  description: "Get custom pen printing in Dubai from ZamPrint. Choose plastic, metal and logo printed pens for corporate branding, gifts and promotions.",
  keywords: [
    "pen printing Dubai",
    "custom pen printing Dubai",
    "logo pens Dubai",
    "promotional pens Dubai",
    "corporate pens Dubai",
    "printed pens Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/pen-printing-dubai",
  },
  openGraph: {
    title: "Pen Printing in Dubai | Custom Pens - ZamPrint",
    description: "Get custom pen printing in Dubai from ZamPrint. Choose plastic, metal and logo printed pens for corporate branding, gifts and promotions.",
    url: "https://zamprint.net/pen-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pen Printing in Dubai | Custom Pens - ZamPrint",
    description: "Get custom pen printing in Dubai from ZamPrint. Choose plastic, metal and logo printed pens for corporate branding, gifts and promotions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const penTypes = [
  {
    title: "Plastic Promotional Pens",
    description:
      "Affordable promotional pens customised with your company logo, ideal for marketing campaigns, exhibitions and giveaways.",
    image: plastic,
  },
  {
    title: "Metal Ballpoint Pens",
    description:
      "Stylish and professional metal pens with custom branding, suitable for corporate gifts and business meetings.",
    image: metal,
  },
  {
    title: "Executive Gift Pens",
    description:
      "Elegant executive pens for premium corporate gifting, business partners, clients and special occasions.",
    image: executive,
  },
  {
    title: "Custom Logo Pens",
    description:
      "Personalised pens featuring your business logo and brand identity to keep your company visible every day.",
    image: custom,
  },
];

const benefits = [
  "Custom printing with company logos and branding",
  "Different pen styles for various business needs",
  "Ideal for promotional giveaways and exhibitions",
  "Suitable for corporate gifts and business events",
  "Professional branding and attractive presentation",
  "Options for personal and bulk business requirements",
];

const faqs = [
  {
    question: "Can I print my company logo on pens?",
    answer:
      "Yes. You can customise pens with your company logo, brand name and other suitable artwork.",
  },
  {
    question: "What types of pens can I customise?",
    answer:
      "You can enquire about different options, including plastic promotional pens, metal ballpoint pens and executive gift pens.",
  },
  {
    question: "Can I order custom pens in bulk?",
    answer:
      "Yes. Custom branded pens are suitable for bulk orders for exhibitions, promotional campaigns, corporate gifting and business events.",
  },
  {
    question: "How can I order custom printed pens?",
    answer:
      "Contact ZamPrint through WhatsApp and share your preferred pen style, quantity and logo or design. Our team will assist you with the quotation.",
  },
];

export default function PenPrintingPage() {
  const whatsappLink =
    "https://wa.me/971551837995?text=Hello%20ZamPrint,%20I%20want%20to%20enquire%20about%20custom%20pen%20printing%20in%20Dubai.";

  return (
    <>
      <Header />
      <Navbar />

      <main className="bg-white text-[#071B3A]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20 md:py-24">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#0875E8]/20 px-5 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
                PROFESSIONAL PRINTING SOLUTIONS
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Custom Pen{" "}
                <span className="text-[#08B9ED]">Printing in Dubai</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Promote your business with custom printed pens from ZamPrint.
                Personalise promotional and corporate pens with your company
                logo, brand name or custom design for marketing campaigns,
                business events and corporate gifting.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
                >
                  Get a Custom Quote →
                </a>

                <a
                  href="#pen-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Pen Types
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative flex h-[340px] w-full max-w-[430px] items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm">
                <div className="absolute left-8 top-8 h-20 w-20 rounded-full bg-[#08B9ED]/20 blur-2xl" />

                <div className="relative flex rotate-[-12deg] items-center justify-center">
                  <div className="relative z-10 flex h-12 w-64 items-center rounded-full border border-slate-300 bg-gradient-to-b from-white via-slate-200 to-slate-400 shadow-2xl">
                    <div className="absolute left-0 top-0 h-full w-9 rounded-l-full border-r border-slate-300 bg-gradient-to-r from-slate-400 to-white" />

                    <div className="absolute left-10 top-0 h-full w-2 bg-white/80" />

                    <div className="absolute left-20 flex items-center gap-1">
                      <span className="text-lg font-black text-[#071B3A]">
                        ZAM
                      </span>
                      <span className="text-sm font-bold tracking-widest text-[#0875E8]">
                        PRINT
                      </span>
                    </div>

                    <div className="absolute right-4 top-[-5px] h-5 w-16 rounded-t-lg border border-slate-300 bg-gradient-to-r from-slate-400 via-white to-slate-300" />

                    <div className="absolute right-[-16px] top-3 h-6 w-5 rounded-r-full border-r-4 border-slate-400" />
                  </div>
                </div>

                <div className="absolute bottom-5 left-0 right-0 text-center text-sm font-semibold tracking-widest text-slate-300">
                  CUSTOM BRANDED PENS
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Pen Printing Dubai
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Make Your Brand Memorable with Custom Printed Pens
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Custom printed pens are practical promotional products that help
              businesses increase brand visibility. ZamPrint offers customised
              pen printing solutions for companies, organisations, exhibitions
              and special events in Dubai.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Add your company logo, business name or custom artwork to create
              branded pens for customers, employees and business partners.
              Whether you need promotional giveaways or corporate gifts, we
              can help you explore suitable options.
            </p>
          </div>
        </section>

        {/* PEN TYPES */}
        <section id="pen-types" className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Custom Pen Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                Explore different pen styles for business branding,
                promotional campaigns and corporate gifting.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {penTypes.map((item, index) => (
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
                Why Choose ZamPrint for Pen Printing?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                At ZamPrint, we help businesses create customised pens that
                represent their brand. From promotional giveaways to executive
                corporate gifts, we offer options to suit different branding
                and business requirements.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071B3A] to-[#0875E8] p-8 shadow-xl md:p-10">
              <h3 className="mb-7 text-2xl font-bold text-white">
                The ZamPrint Difference
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08B9ED] text-sm font-black text-[#071B3A]">
                      ✓
                    </span>

                    <p className="pt-0.5 text-sm leading-7 text-white">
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

            <div className="space-y-4">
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

                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#071B3A] px-6 py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/20 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#08B9ED]/10 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#08B9ED]">
              Let's Get Started
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-white md:text-4xl">
              Ready to Create Your Custom Branded Pens?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Contact ZamPrint for custom pen printing in Dubai. Share your
              logo, preferred pen style and quantity with our team to get
              started.
            </p>

            <a
              href={whatsappLink}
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
