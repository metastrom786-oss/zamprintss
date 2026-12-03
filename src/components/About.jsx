
const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <circle cx="12" cy="8" r="6" />
        <path d="m8.5 13-1 9 4.5-2.5 4.5 2.5-1-9" />
        <path d="m10 8 1.3 1.3L14 6.5" />
      </svg>
    ),
    title: "Exceptional Quality Printing",
    description:
      "Our advanced digital printing technology ensures precision and vibrant results for all your printing needs.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M4 7h16v13H4z" />
        <path d="M7 7V3h10v4M8 11h8M8 15h8M9 20v2m6-2v2" />
      </svg>
    ),
    title: "Wide Range of Services",
    description:
      "From 3D sign printing in Dubai to frosted glass sticker printing, we handle all kinds of custom print requests.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M12 3a9 9 0 1 0 9 9h-9z" />
        <path d="M15 3.5A9 9 0 0 1 20.5 9H15z" />
        <path d="M12 12 5.6 18.4" />
      </svg>
    ),
    title: "Customized Solutions for Your Brand",
    description:
      "Whether it's mugs printing in Dubai or metal water bottle printing in Dubai, we create products that reflect your unique identity.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: "Reliable & Professional",
    description:
      "We pride ourselves on our attention to detail and commitment to delivering outstanding results every time.",
  },
];

export default function About() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E5F3FF] px-5 py-2 text-sm font-bold text-[#0875E8]">
            <span className="h-2 w-2 rounded-full bg-[#08B9ED]" />
            WHY DUBAI CHOOSES ZAMPRINT
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight text-[#071B3A] md:text-5xl">
            Why Choose ZamPrint Over Every Other
            <span className="text-[#0875E8]"> Printing Shop?</span>
          </h2>

          <div className="mt-6 h-1.5 w-24 rounded-full bg-[#08B9ED]" />

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600">
            Your brand deserves printing that makes a lasting impression.
            At ZamPrint, we combine advanced digital printing technology,
            a wide range of services and professional attention to detail
            to bring your ideas to life in Dubai.
          </p>

          <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
            From everyday business printing to customized promotional
            products, we focus on quality, creativity and reliable results.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/contact"
              className="rounded-lg bg-[#0875E8] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#071B3A]"
            >
              Get a Custom Quote →
            </a>

            <span className="text-sm font-semibold text-[#071B3A]">
              Quality • Creativity • Reliability
            </span>
          </div>
        </div>

        {/* Right Feature Cards */}
        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F8FC] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#0875E8] hover:bg-white hover:shadow-xl"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E5F3FF] text-[#0875E8] transition duration-300 group-hover:bg-[#0875E8] group-hover:text-white">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-lg font-extrabold leading-snug text-[#071B3A]">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-slate-600">
                {feature.description}
              </p>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#08B9ED] transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
