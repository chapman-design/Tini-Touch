import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../data/clinic';

export type PageRoute = 'home' | 'treatments';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E0D6] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-6 md:gap-8">
        {/* Zone 1: Single-line Brand Emblem + Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group inline-flex min-w-0 items-center gap-2 sm:gap-3.5 text-[#18293D] transition-colors duration-150"
        >
          <span className="h-[56px] w-[56px] sm:h-[84px] sm:w-[84px] md:h-[110px] md:w-[110px] overflow-hidden rounded-full mix-blend-multiply shrink-0 block">
            <img
              src={CLINIC_IMAGES.logoEmblem.src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover scale-[1.22]"
            />
          </span>
          <span className="font-display truncate text-[1.0625rem] sm:text-2xl md:text-[1.85rem] font-semibold tracking-tight text-[#18293D] group-hover:text-[#825E1E] transition-colors duration-150">
            {CLINIC_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#46576B]"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            aria-current={currentPage === 'home' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#18293D] hover:underline underline-offset-4 ${
              currentPage === 'home' ? 'text-[#18293D] underline' : ''
            }`}
          >
            Home
          </a>
          <a
            href="#treatments"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('treatments');
            }}
            aria-current={currentPage === 'treatments' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#18293D] hover:underline underline-offset-4 ${
              currentPage === 'treatments' ? 'text-[#18293D] underline' : ''
            }`}
          >
            Treatments
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'about');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#18293D] hover:underline underline-offset-4"
          >
            Meet Christina
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('treatments', 'faq');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#18293D] hover:underline underline-offset-4"
          >
            FAQ
          </a>
          <a
            href="#visit"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(currentPage, 'visit');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#18293D] hover:underline underline-offset-4"
          >
            Visit &amp; Hours
          </a>
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href={CLINIC_CONFIG.bookingPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center rounded-md bg-[#18293D] px-3 py-2 text-xs sm:px-5 sm:text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#243A54]"
          >
            Book Now
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#E6E0D6] text-[#18293D] md:hidden cursor-pointer hover:bg-white transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-[#E6E0D6] bg-[#FAF8F5] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              className="min-h-[44px] flex items-center text-base font-medium text-[#18293D] hover:text-[#825E1E]"
            >
              Home
            </a>
            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('treatments');
              }}
              className="min-h-[44px] flex items-center text-base font-medium text-[#18293D] hover:text-[#825E1E]"
            >
              Treatments &amp; Service Menu
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'about');
              }}
              className="min-h-[44px] flex items-center text-base font-medium text-[#18293D] hover:text-[#825E1E]"
            >
              Meet Christina
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('treatments', 'faq');
              }}
              className="min-h-[44px] flex items-center text-base font-medium text-[#18293D] hover:text-[#825E1E]"
            >
              Patient FAQ
            </a>
            <a
              href="#visit"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(currentPage, 'visit');
              }}
              className="min-h-[44px] flex items-center text-base font-medium text-[#18293D] hover:text-[#825E1E]"
            >
              Visit &amp; Hours
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
