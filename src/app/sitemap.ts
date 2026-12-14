import type { MetadataRoute } from "next";

const BASE_URL = "https://zamprint.net";

const SERVICE_ROUTES = [
  "brochure-printing-dubai",
  "business-card-printing-dubai",
  "cap-printing-dubai",
  "conference-flag-printing-dubai",
  "custom-mug-printing-dubai",
  "custom-sticker-printing-dubai",
  "delivery-voucher-printing-dubai",
  "desk-name-plate-printing-dubai",
  "die-cut-sticker-printing-dubai",
  "door-name-plate-printing-dubai",
  "envelope-printing-dubai",
  "flyer-printing-dubai",
  "gate-pass-voucher-printing-dubai",
  "home-name-plate-printing-dubai",
  "id-card-printing-dubai",
  "keychain-printing-dubai",
  "l-shape-flag-printing-dubai",
  "lanyard-printing-dubai",
  "letterhead-printing-dubai",
  "name-badge-printing-dubai",
  "name-bag-printing-dubai",
  "office-name-plate-printing-dubai",
  "payment-voucher-printing-dubai",
  "pen-printing-dubai",
  "pvc-sticker-printing-dubai",
  "receive-voucher-printing-dubai",
  "roll-up-banner-printing-dubai",
  "sail-flag-printing-dubai",
  "stamp-printing-dubai",
  "t-shirt-printing-dubai",
  "table-flag-printing-dubai",
  "tear-drop-flag-printing-dubai",
  "vinyl-sticker-printing-dubai",
  "wall-name-plate-printing-dubai",
  "water-bottle-printing-dubai",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...SERVICE_ROUTES.map((route) => ({
      url: `${BASE_URL}/${route}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
