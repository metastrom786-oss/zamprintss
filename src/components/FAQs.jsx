
const faqColumns = [
  [
    {
      question: "What types of printing services does Zamprint offer?",
      answer:
        "We provide a wide variety of printing services in Dubai, including stickers, name plates, 3D signage, frosted glass stickers, mugs, and metal water bottles printing. We also handle business cards, brochures, flags, roll-ups, and many other customizable products. Whatever your printing needs, we've got you covered!",
    },
    {
      question: "Can you manage bulk orders for businesses?",
      answer:
        "Yes, ZamPrint accepts bulk T-shirt printing enquiries for businesses, corporate events, exhibitions, team uniforms and promotional campaigns. Contact our team with your required quantity, design and specifications to discuss your order and get a quotation.",
    },
    {
      question: "Do you offer personalized designs?",
      answer:
        "Yes! We offer customized printing solutions to match your brand and requirements. You can share your logo, artwork, design ideas or specifications with our team to discuss your personalized printing needs.",
    },
  ],
  [
    {
      question: "How long does it take to complete an order?",
      answer:
        "Order completion time depends on the product, quantity and printing specifications. Our team can provide an estimated delivery time after reviewing your requirements and confirming your order.",
    },
    {
      question: "Are eco-friendly printing options available?",
      answer:
        "We understand the importance of environmentally conscious printing. Eco-friendly material options can be discussed with our team depending on the product and your requirements.",
    },
    {
      question: "Why choose Zamprint for digital printing in Dubai?",
      answer:
        "ZamPrint offers a wide range of printing services and customized solutions for businesses and individuals. From business cards and stickers to signage, promotional products and corporate gifts, we help bring your printing ideas to life.",
    },
  ],
];

function FAQItem({ question, answer }) {
  return (
    <details className="group border-t border-slate-200">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-[#071B3A] transition hover:text-[#0875E8] sm:text-base">
        <span>{question}</span>

        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5F7FD] text-[#0875E8] transition duration-300 group-open:rotate-180">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
          >
            <path
              d="m6 9 6 6 6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </summary>

      <div className="pb-5 pr-8 text-sm leading-7 text-slate-600">
        {answer}
      </div>
    </details>
  );
}

export default function FAQs() {
  return (
    <section className="bg-[#F4F8FC] px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#08B9ED]">
            Got Questions?
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#071B3A] md:text-4xl">
            FAQs
          </h2>

          <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
        </div>

        {/* FAQ Columns */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {faqColumns.map((column, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 bg-white px-6 shadow-sm transition duration-300 hover:shadow-lg md:px-8"
            >
              {column.map((faq) => (
                <FAQItem
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
