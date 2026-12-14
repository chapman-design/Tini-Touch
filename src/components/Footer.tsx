import { CLINIC_CONFIG, CLINIC_IMAGES } from '../data/clinic';
import type { PageRoute } from './Header';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenAccessibility: () => void;
}

export function Footer({ currentPage, onNavigate, onOpenAccessibility }: FooterProps) {
  const year = new Date().getFullYear();

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    sectionId?: string
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page, sectionId);
  };

  return (
    <footer id="visit" className="border-t border-[#18293D] bg-[#18293D] text-slate-200">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Practice Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-5">
              <div className="h-[132px] w-[132px] shrink-0 overflow-hidden rounded-full bg-[#FAF8F5] ring-1 ring-[#DFC07C]/50">
                <img
                  src={CLINIC_IMAGES.logoEmblem.src}
                  alt={CLINIC_IMAGES.logoEmblem.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover scale-[1.22]"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-white">
                  {CLINIC_CONFIG.brandName}
                </p>
                <p className="mt-1 text-sm text-[#DFC07C]">
                  {CLINIC_CONFIG.founderName} <span aria-hidden="true">·</span>{' '}
                  {CLINIC_CONFIG.founderTitle}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {CLINIC_CONFIG.tagline} RN-led neurotoxins, SkinPen® microneedling, PRP/PRF, and
              Sculptra® in South Reno.
            </p>
          </div>

          {/* Column 2: Location & Hours */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-medium text-white">Visit &amp; Hours</h2>
            <dl className="mt-4 space-y-2.5 text-sm text-slate-300">
              <div>
                <dt className="sr-only">Address</dt>
                <dd className="text-white">{CLINIC_CONFIG.addressLine}</dd>
              </div>
              <div>
                <dt className="sr-only">Service Area</dt>
                <dd className="text-slate-400">{CLINIC_CONFIG.serviceArea}</dd>
              </div>
              <div>
                <dt className="sr-only">Hours</dt>
                <dd className="text-white">{CLINIC_CONFIG.hours}</dd>
                <dd className="mt-1 text-xs leading-relaxed text-slate-300">
                  {CLINIC_CONFIG.hoursAfterHoursPrefix}
                  <a
                    href={CLINIC_CONFIG.phoneHref}
                    className="text-[#DFC07C] underline-offset-4 hover:underline whitespace-nowrap"
                  >
                    {CLINIC_CONFIG.phoneDisplay}
                  </a>
                  {CLINIC_CONFIG.hoursAfterHoursSuffix}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a
                    href={`mailto:${CLINIC_CONFIG.emailDisplay}`}
                    className="text-slate-200 underline-offset-4 hover:text-white hover:underline break-all"
                  >
                    {CLINIC_CONFIG.emailDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Instagram</dt>
                <dd>
                  <a
                    href={CLINIC_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DFC07C] underline-offset-4 hover:underline"
                  >
                    Instagram: {CLINIC_CONFIG.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Column 3: Navigation & ADA */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-medium text-white">Explore</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  aria-current={currentPage === 'home' ? 'page' : undefined}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/treatments"
                  onClick={(e) => handleLinkClick(e, 'treatments')}
                  aria-current={currentPage === 'treatments' ? 'page' : undefined}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Treatments &amp; Service Menu
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleLinkClick(e, 'home', 'about')}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Meet Christina
                </a>
              </li>
              <li>
                <a
                  href="/treatments#faq"
                  onClick={(e) => handleLinkClick(e, 'treatments', 'faq')}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Patient FAQ
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_CONFIG.bookingPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#DFC07C] hover:underline underline-offset-4"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clinical & ADA Legal Baseline */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-xs leading-relaxed text-slate-300 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-1">
            <p>{CLINIC_CONFIG.medicalDirectorNote} Individual results vary.</p>
            <p className="text-slate-400">
              © {year} {CLINIC_CONFIG.brandName}. All rights reserved.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAccessibility}
            className="min-h-[40px] self-start rounded-md border border-white/25 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:border-[#DFC07C] hover:text-[#DFC07C] md:self-auto cursor-pointer transition-colors"
          >
            Accessibility &amp; ADA Preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
