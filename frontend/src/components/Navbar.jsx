
export default function Navbar() {
  return (
    <header className="relative mx-auto flex min-h-[88px] w-[calc(100%-3rem)] max-w-[1120px] items-center justify-between gap-7 max-md:min-h-[76px] max-md:w-[calc(100%-2rem)] max-md:flex-wrap max-md:gap-3 max-md:py-4">

      <a
        href="#home"
        className="flex shrink-0 items-center gap-2 text-xl font-bold text-red-900 no-underline"
        aria-label="Home"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-200">
          LOGO
        </div>
      </a>

      <nav
        className="flex items-center gap-[clamp(18px,3vw,36px)] md:absolute md:left-1/2 md:-translate-x-1/2 max-md:order-1 max-md:w-full max-md:justify-center max-md:gap-[clamp(14px,5vw,28px)] max-[380px]:gap-3"
        aria-label="Main navigation"
      >
        <a className="text-sm font-semibold text-red-900 no-underline transition-colors hover:text-red-950 max-md:text-[13px] max-[380px]:text-xs" href="#home" aria-current="page">Home</a>

        <a className="text-sm font-semibold text-slate-600 no-underline transition-colors hover:text-red-900 max-md:text-[13px] max-[380px]:text-xs" href="#explore">Explore</a>

        <a className="text-sm font-semibold text-slate-600 no-underline transition-colors hover:text-red-900 max-md:text-[13px] max-[380px]:text-xs" href="#categories">Categories</a>

        <a className="text-sm font-semibold text-slate-600 no-underline transition-colors hover:text-red-900 max-md:text-[13px] max-[380px]:text-xs" href="#about">About</a>
      </nav>

      <a
        className="ml-auto inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-red-800 px-[17px] text-[13px] font-bold text-white no-underline shadow-md shadow-red-950/10 transition duration-150 hover:-translate-y-px hover:bg-red-950 max-[380px]:min-h-[38px] max-[380px]:px-[11px] max-[380px]:text-xs"
        href="#share-a-story"
      >
        + Share a Story
      </a>
    </header>
  );
}
