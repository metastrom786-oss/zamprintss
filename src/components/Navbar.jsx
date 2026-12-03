
"use client";

import { useState } from "react";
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
      { name: "Door Name plate", href: "/door-name-plate-printing-dubai" },
      { name: "Desk Name plate", href: "/desk-name-plate-printing-dubai" },
      { name: "Walls Name plate", href: "/wall-name-plate-printing-dubai" },
      
      { name: "Office Name plate", href: "/office-name-plate-printing-dubai" },
    ],
  },
  {
    name: "Flags",
    categories: [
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
      { name: "PvC Stickers", href: "/pvc-sticker-printing-dubai" },
      { name: "Vinyl Stickers", href: "/vinyl-sticker-printing-dubai" },
      { name: "Die Cut Stickers", href: "/die-cut-sticker-printing-dubai" },
      { name: "Custom Stickers", href: "/custom-sticker-printing-dubai" },
    ],
  },
];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <nav className="relative z-50 border-b border-[#0875E8] bg-[#071B3A] px-6 py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-7">

        {/* Home Link */}
        <Link
          href="/"
          className="text-base font-bold text-white transition hover:text-[#08B9ED]"
        >
          Home
        </Link>

        {/* Dropdown Menus */}
        {menus.map((menu) => (
          <div
            key={menu.name}
            className="relative"
            onMouseEnter={() => setOpenMenu(menu.name)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === menu.name ? null : menu.name)
              }
              className="flex items-center gap-2 py-2 text-base font-bold text-white transition hover:text-[#08B9ED]"
            >
              {menu.name}
              <span className="text-xs">▼</span>
            </button>

            {/* Dropdown List */}
            {openMenu === menu.name && (
              <div className="absolute left-0 top-full min-w-60 rounded-xl border border-blue-100 bg-white py-2 shadow-xl">
                {menu.categories.map((category) => (
                  <Link
                    key={category.href}
                    href={category.href}
                    onClick={() => setOpenMenu(null)}
                    className="block px-5 py-3 text-sm font-semibold text-[#0875E8] transition hover:bg-blue-50 hover:pl-7 hover:text-[#071B3A]"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

      </div>
    </nav>
  );
}
