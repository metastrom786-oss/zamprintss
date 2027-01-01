
const services = [
  {
    title: "Sticker Printing in Dubai",
    href: "/sticker-printing-dubai",
    description: "Perfect for product labels, branding, and promotions.",
  },
  {
    title: "Name Plates Printing in Dubai",
    href: "/name-plate-dubai",
    description: "Custom designs for offices, buildings, or events.",
  },
  {
    title: "3D Signage in Dubai",
    href: "/3d-signage-dubai",
    description: "Eye-catching displays that create lasting impressions.",
  },
  {
    title: "Frosted Glass Sticker Printing",
    href: "/frosted-glass-sticker-dubai",
    description: "Elegant and functional solutions for privacy and style.",
  },
  {
    title: "Mugs Printing in Dubai",
    href: "/custom-mug-printing-dubai",
    description: "Personalized mugs for promotional gifts or corporate branding.",
  },
  {
    title: "Metal Water Bottle Printing in Dubai",
    href: "/water-bottle-printing-dubai",
    description: "Durable, eco-friendly water bottles customized with your brand.",
  },
  {
    title: "Premium Business Cards",
    href: "/business-card-printing-dubai",
    description: "Leave a lasting impression with business cards that stand out.",
  },
  {
    title: "Paper Bags Printing",
    href: "/name-bag-printing-dubai",
    description: "Eco-friendly options that highlight your brand's commitment to sustainability.",
  },
  {
    title: "Rollup Banners & Flags",
    href: "/flag-printing-dubai",
    description: "High-quality banners for events, exhibitions, and promotions.",
  },
  {
    title: "T-Shirt Printing in Dubai",
    href: "/t-shirt-printing-dubai",
    description: "Custom printed T-shirts for businesses, events, promotions, and personal use.",
  },
];

export default function Services() {
  return (
    <section className="bg-white px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#08B9ED]">
            What We Offer
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
            Services
          </h2>

          <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
        </div>

        {/* Services Content */}
        <div className="rounded-3xl border border-slate-200 bg-[#F4F8FC] p-6 shadow-sm md:p-12">

          <div className="mb-10 text-center">
            <h3 className="text-2xl font-extrabold leading-tight text-[#071B3A] md:text-3xl">
              OUR COMPREHENSIVE DIGITAL PRINTING SERVICES IN DUBAI
            </h3>

            <p className="mx-auto mt-5 max-w-3xl text-base font-semibold leading-7 text-slate-600">
              At Zamprint, we offer a variety of printing services to suit all
              business needs:
            </p>
          </div>

          {/* Two Column Services */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
            {services.map((service) => (
              <a
                key={service.title}
                href={service.href}
                className="group flex items-start gap-4 rounded-xl border border-transparent bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#08B9ED] hover:shadow-lg"
              >
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E5F7FD] text-lg font-bold text-[#0875E8] transition group-hover:bg-[#0875E8] group-hover:text-white">
                  ✓
                </div>

                <div>
                  <h4 className="text-base font-extrabold leading-6 text-[#071B3A] transition group-hover:text-[#0875E8]">
                    {service.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
