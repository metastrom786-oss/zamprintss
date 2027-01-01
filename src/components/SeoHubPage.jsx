import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Shared layout for keyword hub pages (flag, sticker, signage, etc.).
// Each hub targets one primary search term and links down to the
// detailed service pages, so Google sees one strong page per topic
// instead of many thin pages competing for the same keyword.
export default function SeoHubPage({
  eyebrow,
  heading,
  highlight,
  intro,
  cards,
  sections,
  faqs,
  whatsappText,
  breadcrumbName,
  path,
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://zamprint.net/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: breadcrumbName,
        item: `https://zamprint.net${path}`,
      },
    ],
  };

  const whatsappHref = `https://wa.me/971551837995?text=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <>
      <Header />
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <main className="bg-white text-[#071B3A]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#071B3A]">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0875E8]/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#08B9ED]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 lg:py-24">
            <span className="inline-block rounded-full border border-[#08B9ED]/40 bg-[#08B9ED]/10 px-4 py-2 text-xs font-bold tracking-[2px] text-[#08B9ED]">
              {eyebrow}
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
              {heading} <span className="text-[#08B9ED]">{highlight}</span>
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
              {intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
              >
                Get a Custom Quote →
              </a>
              <a
                href="#options"
                className="rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:border-[#08B9ED] hover:bg-white/10"
              >
                Explore Options
              </a>
            </div>
          </div>
        </section>

        {/* OPTION CARDS WITH INTERNAL LINKS */}
        <section id="options" className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-extrabold md:text-4xl">
              {breadcrumbName} Options
            </h2>
            <div className="mt-4 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((card) => (
                <a
                  key={card.href}
                  href={card.href}
                  className="group rounded-2xl border border-slate-200 bg-[#F4F8FC] p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#0875E8] hover:shadow-lg"
                >
                  <h3 className="text-lg font-extrabold leading-snug group-hover:text-[#0875E8]">
                    {card.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {card.description}
                  </p>
                  <span className="mt-4 inline-block text-sm font-bold text-[#0875E8]">
                    View details →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CONTENT SECTIONS */}
        {sections.map((section, index) => (
          <section
            key={section.heading}
            className={index % 2 === 0 ? "bg-[#F4F8FC] px-6 py-16" : "px-6 py-16"}
          >
            <div className="mx-auto max-w-5xl">
              <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
                {section.heading}
              </h2>
              <div className="mt-4 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="mt-6 text-base leading-8 text-slate-600"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm font-semibold leading-6 shadow-sm"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E5F7FD] text-xs font-bold text-[#0875E8]">
                        ✓
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {/* HOW TO ORDER */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#071B3A] p-8 text-white md:p-12">
            <h2 className="text-3xl font-extrabold">How to Order</h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-300">
              Share your design or logo, required size and quantity with the
              ZamPrint team on WhatsApp. We will confirm the material, finish,
              price and production time in your quotation before printing
              starts, so there are no surprises later.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-lg bg-[#0875E8] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </section>

        {/* FAQS */}
        <section className="bg-[#F4F8FC] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-extrabold md:text-4xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 shadow-sm md:px-8">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-t border-slate-200 first:border-t-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold transition hover:text-[#0875E8] sm:text-base">
                    <span>{faq.question}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5F7FD] text-[#0875E8]">
                      +
                    </span>
                  </summary>
                  <div className="pb-5 pr-8 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
