
import Image from "next/image";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import sublimation from "@/assets/images/mug/mugs10.jpg";
import single from "@/assets/images/mug/mugs4.jpg"
import two from "@/assets/images/mug/Two-Tone-Mugs-with-Sublimation-Printing.webp"
import custom from "@/assets/images/mug/22.jpg"

export const metadata = {
  title: "Mug Printing in Dubai | Custom Mugs - ZamPrint",
  description: "Get custom mug printing in Dubai from ZamPrint. Choose sublimation, single tone and two tone mugs for gifts, branding and business promotions.",
  keywords: [
    "custom mug printing Dubai",
    "mug printing Dubai",
    "sublimation mugs Dubai",
    "personalized mugs Dubai",
    "promotional mugs Dubai",
    "custom mugs Dubai",
    "customized mugs Dubai",
    "personalised mugs Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/custom-mug-printing-dubai",
  },
  openGraph: {
    title: "Mug Printing in Dubai | Custom Mugs - ZamPrint",
    description: "Get custom mug printing in Dubai from ZamPrint. Choose sublimation, single tone and two tone mugs for gifts, branding and business promotions.",
    url: "https://zamprint.net/custom-mug-printing-dubai",
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mug Printing in Dubai | Custom Mugs - ZamPrint",
    description: "Get custom mug printing in Dubai from ZamPrint. Choose sublimation, single tone and two tone mugs for gifts, branding and business promotions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const mugTypes = [
  {
    title: "Sublimation Mugs",
  description:
    "Sublimation mugs in Dubai with vibrant, durable prints, ideal for daily use and personalised gifts.",
  image: sublimation,
  },
  {
    title: "Single Tone Mugs",
  description:
    "Single tone mugs in Dubai with a clean, stylish look, ideal for everyday use and personalised gifts.",
  image: single,
  },
  {
    title: "Two Tone Mugs",
  description:
    "Two tone mugs in Dubai with stylish colour combinations, ideal for daily use and personalised gifts.",
  image: two,
  },
  {
     title: "Custom Mugs",
  description:
    "Custom mugs in Dubai with personalised designs, names or logos, perfect for gifts and promotions.",
  image: custom,
  },
];

const benefits = [
  "High-quality printing with vibrant colours",
  "Custom designs, photos and company logos",
  "Ideal for personal and corporate gifting",
  "Suitable for promotional campaigns and events",
  "Professional finishing and attractive presentation",
  "Customisation options to match your requirements",
];

const faqs = [
  {
    question: "Can I print my company logo on mugs?",
    answer:
      "Yes. We offer custom mug printing with company logos, brand colours and promotional designs for businesses in Dubai.",
  },
  {
    question: "Can I print personal photos on mugs?",
    answer:
      "Yes. You can customise mugs with personal photographs, names, messages and your own artwork.",
  },
  {
    question: "Do you offer bulk mug printing?",
    answer:
      "Yes. We can handle bulk mug printing requirements for corporate gifts, promotional campaigns and special events.",
  },
  {
    question: "How can I order custom printed mugs?",
    answer:
      "Contact ZamPrint through WhatsApp with your design and quantity requirements. Our team will help you with the available options and quotation.",
  },
];

export default function CustomMugPrintingPage() {
  const whatsappLink =
    "https://wa.me/971551837995?text=Hello%20ZamPrint,%20I%20want%20to%20enquire%20about%20custom%20mug%20printing%20in%20Dubai.";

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
  Custom Mug{" "}
  <span className="text-[#08B9ED]">Printing in Dubai</span>
</h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Create personalised mugs with your photos, artwork or company
                logo. ZamPrint offers custom mug printing solutions for
                personal gifts, businesses and promotional events in Dubai.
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
                  href="#mug-types"
                  className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:text-[#08B9ED]"
                >
                  Explore Mug Types
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative flex h-[340px] w-full max-w-[430px] items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm">
                <div className="absolute left-8 top-8 h-20 w-20 rounded-full bg-[#08B9ED]/20 blur-2xl" />
                <div className="relative flex items-center">
                  <div className="relative z-10 flex h-48 w-52 items-center justify-center rounded-b-[35px] rounded-t-[22px] border border-slate-200 bg-gradient-to-br from-white via-slate-100 to-slate-300 shadow-2xl">
                    <div className="absolute -right-12 top-12 h-24 w-16 rounded-r-full border-[12px] border-slate-200" />
                    <div className="relative z-10 text-center">
                      <span className="block text-3xl font-black tracking-tight text-[#071B3A]">
                        ZAM
                      </span>
                      <span className="mt-1 block text-sm font-bold tracking-[4px] text-[#0875E8]">
                        PRINT
                      </span>
                      <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-[#08B9ED]" />
                      <span className="mt-2 block text-[9px] font-semibold tracking-widest text-slate-500">
                        YOUR DESIGN
                      </span>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-5 left-0 right-0 text-center text-sm font-semibold tracking-widest text-slate-300">
                  CUSTOM PRINTED MUGS
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
              Custom Mug Printing Dubai
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#071B3A] md:text-4xl">
              Personalised Mugs Made for Every Occasion
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              Make everyday moments special with custom printed mugs from
              ZamPrint. Whether you need personalised photo mugs, promotional
              merchandise or branded corporate gifts, we help bring your
              designs to life with professional printing.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Choose from different mug styles and customise them with your
              favourite images, messages or business logo. Our mug printing
              solutions are suitable for individuals, companies and events
              across Dubai.
            </p>
          </div>
        </section>

        {/* MUG TYPES */}
        <section id="mug-types" className="bg-[#F4F8FC] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0875E8]">
                Explore Our Collection
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
                Our Custom Mug Printing Options
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                Discover our range of custom printed mugs for personal use,
                business branding and memorable gifting.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {mugTypes.map((item, index) => (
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
                Why Choose ZamPrint for Mug Printing?
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#08B9ED]" />

              <p className="mt-6 leading-8 text-slate-600">
                At ZamPrint, we make custom mug printing simple and convenient.
                From personal photo mugs to corporate branded merchandise, we
                focus on delivering printing solutions that match your
                requirements.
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
              Ready to Create Your Custom Mugs?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              Get in touch with ZamPrint for custom mug printing in Dubai.
              Share your design and requirements with our team to get started.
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
