
"use client";

import { useRef, useState } from "react";
import Link from "next/link";

const menus = [
  {
    name: "Digital & Marketing",
    categories: [
      { name: "Business Cards", href: "/business-card-printing-dubai" },
      { name: "Flyers", href: "/flyer-printing-dubai" },
      { name: "Brochures", href: "/brochure-printing-dubai" },
      { name: "Letterheads", href: "/letterhead-printing-dubai" },
      { name: "Envelopes", href: "/envelope-printing-dubai" },
      { name: "Stamps", href: "/stamp-printing-dubai" },
    ],
  },
  {
    name: "Offset",
    categories: [
      { name: "Receive Voucher", href: "/receive-voucher-printing-dubai" },
      { name: "Payment Voucher", href: "/payment-voucher-printing-dubai" },
      { name: "Gate pass Voucher", href: "/gate-pass-voucher-printing-dubai" },
      { name: "Delivery voucher", href: "/delivery-voucher-printing-dubai" },
    ],
  },
  {
    name: "Indoor & Outdoor",
    categories: [
      { name: "Name Plates", href: "/name-plate-dubai" },
      { name: "3D Signage", href: "/3d-signage-dubai" },
      { name: "Door Name plate", href: "/door-name-plate-printing-dubai" },
      { name: "Desk Name plate", href: "/desk-name-plate-printing-dubai" },
      { name: "Walls Name plate", href: "/wall-name-plate-printing-dubai" },
      { name: "Office Name plate", href: "/office-name-plate-printing-dubai" },
    ],
  },
  {
    name: "Flags",
    categories: [
      { name: "Flag Printing", href: "/flag-printing-dubai" },
      { name: "Sail Flags", href: "/sail-flag-printing-dubai" },
      { name: "Tear drop Flags", href: "/tear-drop-flag-printing-dubai" },
      { name: "L shap Flags", href: "/l-shape-flag-printing-dubai" },
      { name: "Table Flags", href: "/table-flag-printing-dubai" },
      { name: "Confrance Flags", href: "/conference-flag-printing-dubai" },
      { name: "Roll up Baner", href: "/roll-up-banner-printing-dubai" },
    ],
  },
  {
    name: "Corporate Gift",
    categories: [
      { name: "Corporate Gifts", href: "/corporate-gifts-dubai" },
      { name: "Custom Mugs", href: "/custom-mug-printing-dubai" },
      { name: "Water Bottles", href: "/water-bottle-printing-dubai" },
      { name: "Pens", href: "/pen-printing-dubai" },
      { name: "Keychains", href: "/keychain-printing-dubai" },
      { name: "T-Shirts", href: "/t-shirt-printing-dubai" },
      { name: "Lanyards", href: "/lanyard-printing-dubai" },
      { name: "ID Cards", href: "/id-card-printing-dubai" },
      { name: "Caps", href: "/cap-printing-dubai" },
      { name: "Name Bags", href: "/name-bag-printing-dubai" },
      { name: "Name Badges", href: "/name-badge-printing-dubai" },
    ],
  },
  {
    name: "Sticker & Label",
    categories: [
      { name: "Sticker Printing", href: "/sticker-printing-dubai" },
      { name: "Frosted Glass Stickers", href: "/frosted-glass-sticker-dubai" },
      { name: "PvC Stickers", href: "/pvc-sticker-printing-dubai" },
      { name: "Vinyl Stickers", href: "/vinyl-sticker-printing-dubai" },
      { name: "Die Cut Stickers", href: "/die-cut-sticker-printing-dubai" },
      { name: "Custom Stickers", href: "/custom-sticker-printing-dubai" },
    ],
  },
];

export default function Navbar() {
  const sliderRef = useRef(null);
  const [openMenu, setOpenMenu] = useState(null);

  const slide = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * 180,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="relative z-50 w-full border-b border-[#0875E8] bg-[#071B3A]">

      {/* MOBILE ARROW SLIDER */}
      <div className="flex w-full items-center md:hidden">

        <button
          type="button"
          onClick={() => slide(-1)}
          aria-label="Previous menu"
          className="flex h-12 w-9 shrink-0 items-center justify-center text-white hover:text-[#08B9ED]"
        >
          <span className="text-2xl">‹</span>
        </button>

        <div
          ref={sliderRef}
          className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto whitespace-nowrap scroll-smooth py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <Link
            href="/"
            onClick={() => setOpenMenu(null)}
            className="shrink-0 text-sm font-bold text-white hover:text-[#08B9ED]"
          >
            Home
          </Link>

          {menus.map((menu) => (
            <button
              key={menu.name}
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === menu.name ? null : menu.name)
              }
              className={`shrink-0 text-sm font-semibold transition ${
                openMenu === menu.name
                  ? "text-[#08B9ED]"
                  : "text-white hover:text-[#08B9ED]"
              }`}
            >
              {menu.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => slide(1)}
          aria-label="Next menu"
          className="flex h-12 w-9 shrink-0 items-center justify-center text-white hover:text-[#08B9ED]"
        >
          <span className="text-2xl">›</span>
        </button>

      </div>

      {/* MOBILE SELECTED CATEGORY DROPDOWN */}
      {openMenu && (
        <div className="border-t border-blue-900 bg-white py-2 md:hidden">
          {menus
            .find((menu) => menu.name === openMenu)
            ?.categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                onClick={() => setOpenMenu(null)}
                className="block break-words px-5 py-3 text-sm font-semibold text-[#0875E8] hover:bg-blue-50"
              >
                {category.name}
              </Link>
            ))}
        </div>
      )}

      {/* DESKTOP NAVBAR - ORIGINAL DROPDOWNS */}
      <div className="mx-auto hidden max-w-7xl flex-wrap items-center justify-center gap-7 px-6 py-4 md:flex">

        <Link
          href="/"
          className="text-base font-bold text-white transition hover:text-[#08B9ED]"
        >
          Home
        </Link>

        {menus.map((menu) => (
          <div key={menu.name} className="group relative">

            <button
              type="button"
              className="flex items-center gap-2 py-2 text-base font-bold text-white transition hover:text-[#08B9ED]"
            >
              {menu.name}
              <span className="text-xs">▼</span>
            </button>

            <div className="invisible absolute left-0 top-full z-50 mt-1 w-60 translate-y-2 rounded-xl border border-blue-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

              {menu.categories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  className="block px-5 py-3 text-sm font-semibold text-[#0875E8] transition hover:bg-blue-50 hover:pl-7 hover:text-[#071B3A]"
                >
                  {category.name}
                </Link>
              ))}

            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}
