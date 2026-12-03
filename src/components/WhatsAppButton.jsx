
"use client";

export default function WhatsAppButton() {
  const phoneNumber = "971551837995";

  const message = encodeURIComponent(
    "Hello ZamPrint! I am interested in your printing services. I would like to place an order."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ZamPrint on WhatsApp"
      className="fixed bottom-6 right-6 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9 fill-current"
        aria-hidden="true"
      >
        <path d="M16 3C8.83 3 3 8.83 3 16c0 2.3.61 4.55 1.77 6.53L3 29l6.64-1.74A12.93 12.93 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16 3Zm0 23.8c-1.96 0-3.89-.53-5.57-1.54l-.4-.24-3.94 1.03 1.05-3.84-.26-.42A10.72 10.72 0 1 1 16 26.8Zm5.9-8.03c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.7s1.15 3.13 1.31 3.34c.16.21 2.26 3.45 5.48 4.83.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  );
}
