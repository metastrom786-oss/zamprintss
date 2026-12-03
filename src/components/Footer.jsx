
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
  { name: "Products", href: "/#products" },
  { name: "Services", href: "/#services" },
  { name: "FAQs", href: "/#faqs" },
  { name: "Contact Us", href: "/contact" },
];

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.1H7.6V13h2.7v8h3.2Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://www.pinterest.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.3-2.5 3.3-5.5 0-2.3-1.6-4-4.4-4-3.2 0-5.2 2.4-5.2 5.1 0 .9.3 1.9.8 2.4.2.3.3.4.2.7l-.3 1c-.1.3-.3.4-.6.3-1.4-.6-2-2.2-2-4 0-3 2.5-6.6 7.4-6.6 4 0 6.7 2.9 6.7 6.1 0 4.2-2.3 7.3-5.7 7.3-1.1 0-2.2-.6-2.6-1.3l-.7 2.8c-.3 1-.9 2-1.4 2.8A10 10 0 1 0 12 2Z" />
      </svg>
    ),
  },
];

function FooterHeading({ children }) {
  return (
    <div className="mb-7">
      <h3 className="text-lg font-extrabold text-white">{children}</h3>
      <div className="mt-3 h-1 w-12 rounded-full bg-[#08B9ED]" />
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#06152E] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#0875E8]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#08B9ED]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-12">

        {/* Top CTA */}
        <div className="relative overflow-hidden rounded-3xl border border-[#0875E8]/40 bg-gradient-to-r from-[#0875E8] to-[#0753B5] px-7 py-9 shadow-2xl md:flex md:items-center md:justify-between md:px-12">
          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-100">
              Let's Create Something Great
            </span>
            <h2 className="mt-3 text-2xl font-extrabold md:text-3xl">
              Need Printing for Your Business?
            </h2>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Let's bring your ideas to life with ZamPrint.
            </p>
          </div>

          <a
            href="https://wa.me/971551837995"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-[#071B3A] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#08B9ED] hover:text-white md:mt-0"
          >
            Get In Touch
            <span>→</span>
          </a>

          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
        </div>

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div>
            <Image
              src="/images/zamprint-logo.png"
              alt="ZamPrint Logo"
              width={190}
              height={65}
              className="h-auto w-[175px] object-contain"
            />

            <p className="mt-6 text-sm leading-7 text-slate-300">
              ZamPrint provides professional printing solutions in Dubai.
              From business printing and stickers to signage and customized
              corporate gifts, we help bring your brand to life.
            </p>

            <h4 className="mb-4 mt-7 text-sm font-bold text-white">
              Connect With Us
            </h4>

            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-[#08B9ED] hover:bg-[#0875E8] hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <FooterHeading>Explore ZamPrint</FooterHeading>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-3 text-sm text-slate-300 transition hover:text-[#08B9ED]"
                  >
                    <span className="text-[#08B9ED] transition group-hover:translate-x-1">
                      →
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Contact Information</FooterHeading>

            <div className="space-y-6">

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0875E8]/20 text-xl text-[#08B9ED]">
                  ⌖
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Our Address</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Al Murar, Dubai,
                    <br />
                    United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0875E8]/20 text-lg text-[#08B9ED]">
                  ✉
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Email Us</h4>
                  <a
                    href="mailto:info@zamprint.net"
                    className="mt-2 block break-all text-sm text-slate-300 transition hover:text-[#08B9ED]"
                  >
                    info@zamprint.net
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0875E8]/20 text-lg text-[#08B9ED]">
                  ☎
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">WhatsApp Us</h4>
                  <a
                    href="https://wa.me/971551837995"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-sm text-slate-300 transition hover:text-[#08B9ED]"
                  >
                    +971 55 183 7995
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Map */}
          <div>
            <FooterHeading>Find Our Location</FooterHeading>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 shadow-2xl">
              <iframe
                title="ZamPrint - Al Murar Dubai Map"
                src="https://maps.google.com/maps?q=Al%20Murar%2C%20Dubai%2C%20United%20Arab%20Emirates&output=embed"
                width="100%"
                height="230"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="rounded-xl"
              />
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Al+Murar+Dubai+United+Arab+Emirates"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#08B9ED] transition hover:text-white"
            >
              View on Google Maps <span>↗</span>
            </a>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10 bg-[#041126]/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} ZamPrint. All Rights Reserved.
          </p>

          <p className="text-xs font-medium text-slate-400">
            Printing Your Ideas. Building Your Brand.
          </p>
        </div>
      </div>

    </footer>
  );
}
