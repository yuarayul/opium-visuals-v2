import { Link } from "@tanstack/react-router";

import { profile } from "@/data/profile";

const navClass =
  "relative py-2 text-xs font-black after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-ink-black after:transition-transform after:duration-300 hover:text-ink-black hover:after:origin-left hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-black sm:text-sm";
const activeClass = `${navClass} text-ink-black after:scale-x-100`;

export function AvailabilityBar() {
  return (
    <Link
      to="/resume"
      className="block border-b-2 border-ink-black bg-ink-black px-4 py-2 text-center text-[0.65rem] font-black text-brutalist-pink transition-colors hover:bg-off-white hover:text-ink-black sm:text-xs"
    >
      {profile.availability} <span aria-hidden="true">→</span>
      <span className="sr-only">. See resume.</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <nav
      aria-label="Primary navigation"
      className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-2 border-ink-black bg-brutalist-pink px-4 py-4 sm:px-6 sm:py-5"
    >
      <Link to="/" className="flex shrink-0 items-center gap-2 text-lg font-black text-off-white sm:gap-3 sm:text-2xl">
        <img
          src="/brand/opiumvisuals-logo.webp"
          alt=""
          aria-hidden="true"
          width={360}
          height={126}
          className="h-6 w-auto sm:h-8"
        />
        OPIUM VISUALS®
      </Link>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-off-white sm:gap-x-8">
        <Link to="/" hash="work" className={navClass}>WORK</Link>
        <Link to="/logos" className={navClass} activeProps={{ className: activeClass }}>LOGOS</Link>
        <Link to="/product-design" className={navClass} activeProps={{ className: activeClass }}>PRODUCT</Link>
        <Link to="/services" className={navClass} activeProps={{ className: activeClass }}>SERVICES</Link>
        <Link to="/resume" className={navClass} activeProps={{ className: activeClass }}>RESUME</Link>
        <Link to="/about" className={navClass} activeProps={{ className: activeClass }}>ABOUT</Link>
        <Link to="/contact" className={navClass} activeProps={{ className: activeClass }}>CONTACT</Link>
      </div>
    </nav>
  );
}
