import { ArrowUpRight } from 'lucide-react';
import { SKINMATCH_PRODUCT_URL } from '../data/surveyConfig';

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E2D9] bg-[#FAF9F6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#1C231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] rounded-md"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2D4739] text-[#FAF9F6]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3c-3.5 3.8-5.5 7-5.5 10.2a5.5 5.5 0 0 0 11 0C17.5 10 15.5 6.8 12 3Z" />
              <path d="M12 8.5v7.5" />
              <path d="M9.5 13.5 12 11l2.5 2.5" />
            </svg>
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight">
            SkinMatch AI
          </span>
        </a>

        <nav
          aria-label="მთავარი ნავიგაცია"
          className="hidden items-center gap-6 text-sm font-medium text-[#525E57] md:flex"
        >
          <a
            href="#about-research"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#1C231F] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] rounded-sm"
          >
            კვლევის შესახებ
          </a>
          <a
            href="#survey-form"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#1C231F] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] rounded-sm"
          >
            კითხვარი
          </a>
        </nav>

        <div className="flex shrink-0 items-center">
          <a
            href={SKINMATCH_PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#2D4739]/25 bg-white px-3.5 py-2 text-xs font-medium text-[#2D4739] transition-colors duration-150 hover:border-[#2D4739] hover:bg-[#2D4739] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] focus-visible:ring-offset-2 sm:text-sm"
          >
            <span className="hidden sm:inline">გაიცანით პროდუქტი: SkinMatch AI</span>
            <span className="sm:hidden">SkinMatch AI</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
