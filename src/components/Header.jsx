
import Image from "next/image";

export default function Header() {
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

        <Image
          src="/images/zamprint-logo.png"
          alt="ZamPrint Logo"
          width={190}
          height={65}
          priority
          className="h-auto w-[170px] object-contain"
        />

        {/* Dark Search Bar */}
        <div className="flex w-56 items-center overflow-hidden rounded-lg border-2 border-[#0875E8] bg-[#071B3A]">
          <input
            type="search"
            placeholder="Search..."
            className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-300"
          />
          <span className="px-3 py-3 text-lg text-[#08B9ED]">
            ⌕
          </span>
        </div>

      </div>
    </header>
  );
}
