
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroImage1 from "@/assets/images/hero-printing-1.jpg";
import HeroImage2 from "@/assets/images/hero-printing-2.jpg";


const slides = [
  {
    image: "",
    label: "",
    heading: "Printing Solutions That",
    highlight: "Speak Your Brand",
    subtitle: "",
    description:
      "At Zamprint, we specialize in making your ideas a reality with premium printing services in Dubai. From customized business cards and promotional products to personalized stationery, we help businesses stand out with high-quality prints that leave a lasting impression. Whether you're looking for a simple design or something unique.",
    closing: "",
  },
  {
    image: "",
    label: "",
    heading: "THE LEADING DIGITAL",
    highlight: "PRINTING SERVICES IN DUBAI",
    subtitle: "For All Your Needs",
    description:
      "At Zamprint, we bring your ideas to life with high-quality digital printing services in Dubai. From stickers, name plates, to premium business cards.",
    closing: "We help your brand stand out.",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slider = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(slider);
  }, []);

  const currentSlide = slides[activeSlide];

  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#071B3A]">

     {/* Background Images */}
<Image
  src={activeSlide === 0 ? HeroImage1 : HeroImage2}
  alt="ZamPrint Printing Services"
  fill
  priority
  sizes="100vw"
  className="object-cover"
/>
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/10" />
      {/* Hero Text */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
        <div className="max-w-4xl">

          {currentSlide.label && (
            <p className="mb-4 text-sm font-bold tracking-widest text-[#08B9ED]">
              {currentSlide.label}
            </p>
          )}

          <h1 className="mb-5 break-words text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
            {currentSlide.heading}
            <span className="block text-[#08B9ED]">
              {currentSlide.highlight}
            </span>
          </h1>

          {currentSlide.subtitle && (
            <h2 className="mb-5 text-2xl font-semibold text-white">
              {currentSlide.subtitle}
            </h2>
          )}

          <p className="mb-5 max-w-3xl text-base leading-8 text-slate-100 md:text-lg">
            {currentSlide.description}
          </p>

          {currentSlide.closing && (
            <p className="mb-8 text-lg font-bold text-[#08B9ED]">
              {currentSlide.closing}
            </p>
          )}

          <Link
            href="/contact"
            className="inline-block rounded-lg bg-[#0875E8] px-9 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#08B9ED]"
          >
            Order Now →
          </Link>

        </div>
      </div>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-0 z-20 flex w-full justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-3 rounded-full transition-all duration-300 ${
              activeSlide === index
                ? "w-9 bg-[#08B9ED]"
                : "w-3 bg-white/60"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
