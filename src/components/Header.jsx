"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// All 35 service pages on zamprint.net, so search finds every service.
const SEARCH_ITEMS = [
  { name: "Business Cards", href: "/business-card-printing-dubai", category: "Digital & Marketing", keywords: "business card visiting card" },
  { name: "Flyers", href: "/flyer-printing-dubai", category: "Digital & Marketing", keywords: "flyer pamphlet leaflet" },
  { name: "Brochures", href: "/brochure-printing-dubai", category: "Digital & Marketing", keywords: "brochure booklet catalogue catalog" },
  { name: "Letterheads", href: "/letterhead-printing-dubai", category: "Digital & Marketing", keywords: "letterhead letter head stationery" },
  { name: "Envelopes", href: "/envelope-printing-dubai", category: "Digital & Marketing", keywords: "envelope envelop" },
  { name: "Stamps", href: "/stamp-printing-dubai", category: "Digital & Marketing", keywords: "stamp rubber stamp self ink company stamp" },
  { name: "Receive Voucher", href: "/receive-voucher-printing-dubai", category: "Offset", keywords: "receive voucher receipt" },
  { name: "Payment Voucher", href: "/payment-voucher-printing-dubai", category: "Offset", keywords: "payment voucher receipt" },
  { name: "Gate Pass Voucher", href: "/gate-pass-voucher-printing-dubai", category: "Offset", keywords: "gate pass voucher" },
  { name: "Delivery Voucher", href: "/delivery-voucher-printing-dubai", category: "Offset", keywords: "delivery voucher" },
  { name: "Door Name Plate", href: "/door-name-plate-printing-dubai", category: "Indoor & Outdoor", keywords: "door name plate" },
  { name: "Desk Name Plate", href: "/desk-name-plate-printing-dubai", category: "Indoor & Outdoor", keywords: "desk name plate" },
  { name: "Wall Name Plate", href: "/wall-name-plate-printing-dubai", category: "Indoor & Outdoor", keywords: "wall name plate" },
  { name: "Office Name Plate", href: "/office-name-plate-printing-dubai", category: "Indoor & Outdoor", keywords: "office name plate" },
  { name: "Home Name Plate", href: "/home-name-plate-printing-dubai", category: "Indoor & Outdoor", keywords: "home name plate house" },
  { name: "Sail Flags", href: "/sail-flag-printing-dubai", category: "Flags", keywords: "sail flag beach flag" },
  { name: "Tear Drop Flags", href: "/tear-drop-flag-printing-dubai", category: "Flags", keywords: "tear drop teardrop flag" },
  { name: "L Shape Flags", href: "/l-shape-flag-printing-dubai", category: "Flags", keywords: "l shape flag" },
  { name: "Table Flags", href: "/table-flag-printing-dubai", category: "Flags", keywords: "table flag desk flag" },
  { name: "Conference Flags", href: "/conference-flag-printing-dubai", category: "Flags", keywords: "conference flag" },
  { name: "Roll Up Banner", href: "/roll-up-banner-printing-dubai", category: "Flags", keywords: "roll up banner rollup standee" },
  { name: "Custom Mugs", href: "/custom-mug-printing-dubai", category: "Corporate Gift", keywords: "mug cup coffee mug magic mug" },
  { name: "Water Bottles", href: "/water-bottle-printing-dubai", category: "Corporate Gift", keywords: "water bottle metal bottle" },
  { name: "Pens", href: "/pen-printing-dubai", category: "Corporate Gift", keywords: "pen plastic pen metal pen" },
  { name: "Keychains", href: "/keychain-printing-dubai", category: "Corporate Gift", keywords: "keychain key chain" },
  { name: "T-Shirts", href: "/t-shirt-printing-dubai", category: "Corporate Gift", keywords: "t shirt tshirt tee" },
  { name: "Lanyards", href: "/lanyard-printing-dubai", category: "Corporate Gift", keywords: "lanyard id card holder" },
  { name: "ID Cards", href: "/id-card-printing-dubai", category: "Corporate Gift", keywords: "id card identity card" },
  { name: "Caps", href: "/cap-printing-dubai", category: "Corporate Gift", keywords: "cap hat" },
  { name: "Name Bags", href: "/name-bag-printing-dubai", category: "Corporate Gift", keywords: "name bag paper bag" },
  { name: "Name Badges", href: "/name-badge-printing-dubai", category: "Corporate Gift", keywords: "name badge" },
  { name: "PVC Stickers", href: "/pvc-sticker-printing-dubai", category: "Sticker & Label", keywords: "pvc sticker waterproof sticker" },
  { name: "Vinyl Stickers", href: "/vinyl-sticker-printing-dubai", category: "Sticker & Label", keywords: "vinyl sticker" },
  { name: "Die Cut Stickers", href: "/die-cut-sticker-printing-dubai", category: "Sticker & Label", keywords: "die cut sticker" },
  { name: "Custom Stickers", href: "/custom-sticker-printing-dubai", category: "Sticker & Label", keywords: "custom sticker label" },
];

function normalize(text) {
  return text.toLowerCase().replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();
}

export default function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const boxRef = useRef(null);

  const words = normalize(query).split(" ").filter(Boolean);
  const results =
    words.length === 0
      ? []
      : SEARCH_ITEMS.filter((item) => {
          const haystack = normalize(`${item.name} ${item.category} ${item.keywords} ${item.href}`);
          return words.every((word) => haystack.includes(word));
        }).slice(0, 8);

  useEffect(() => {
    setHighlight(0);
  }, [query]);

  useEffect(() => {
    function onClickOutside(event) {
      if (boxRef.current && !boxRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function goTo(item) {
    if (!item) return;
    setQuery("");
    setOpen(false);
    router.push(item.href);
  }

  function onKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setHighlight((current) => (results.length === 0 ? 0 : (current + 1) % results.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlight((current) =>
        results.length === 0 ? 0 : (current - 1 + results.length) % results.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      goTo(results[highlight] || results[0]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <header className="w-full bg-white">

      {/* Top Contact Strip */}
      <div className="bg-[#071B3A] px-6 py-2 text-xs text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="mailto:info@zamprint.net">
            ✉ info@zamprint.net
          </a>

          <a
            href="https://wa.me/971551837995"
            target="_blank"
            rel="noopener noreferrer"
          >
            ☎ +971 55 183 7995
          </a>
        </div>
      </div>

      {/* Logo and Search */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-5">
        <Link href="/" aria-label="ZamPrint home">
          <Image
            src="/Images/zamprint-logo.png"
            alt="ZamPrint Logo"
            width={190}
            height={65}
            priority
            className="h-auto w-[170px] object-contain"
          />
        </Link>
        {/* Working Search Bar */}
        <div ref={boxRef} className="relative w-56 sm:w-72">
          <div className="flex items-center overflow-hidden rounded-lg border-2 border-[#0875E8] bg-[#071B3A]">
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={onKeyDown}
              placeholder="Search..."
              aria-label="Search printing services"
              className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-300"
            />
            <button
              type="button"
              aria-label="Search"
              onClick={() => goTo(results[highlight] || results[0])}
              className="px-3 py-3 text-lg text-[#08B9ED]"
            >
              ⌕
            </button>
          </div>

          {open && query.trim() !== "" && (
            <div className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
              {results.length === 0 ? (
                <p className="px-4 py-3 text-sm text-slate-600">
                  No results for “{query.trim()}”. Try “mug”, “voucher” or “flag”.
                </p>
              ) : (
                <ul>
                  {results.map((item, index) => (
                    <li key={item.href}>
                      <button
                        type="button"
                        onMouseDown={(event) => {
                          event.preventDefault();
                          goTo(item);
                        }}
                        onMouseEnter={() => setHighlight(index)}
                        className={`flex w-full flex-col px-4 py-3 text-left transition ${
                          index === highlight ? "bg-[#E8F3FE]" : "bg-white"
                        }`}
                      >
                        <span className="text-sm font-bold text-[#071B3A]">{item.name}</span>
                        <span className="text-xs text-slate-500">{item.category} Printing in Dubai</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
