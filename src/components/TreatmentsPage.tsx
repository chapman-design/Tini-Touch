import { useState } from 'react';
import { ChevronDown, ArrowLeft } from 'lucide-react';
import { CLINIC_CONFIG, FAQ_ITEMS, TREATMENTS, type TreatmentCategory } from '../data/clinic';
import type { PageRoute } from './Header';

interface TreatmentsPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type FilterOption = 'All' | TreatmentCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Consultation',
  'Injectables & Volume',
  'Skin & Regenerative',
];

export function TreatmentsPage({ onNavigate }: TreatmentsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleTreatments =
    selectedCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Editorial Service Menu Header */}
      <section className="border-b border-[#E6E0D6] py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#46576B] hover:text-[#18293D] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </a>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#825E1E]">
                Tini Touch Aesthetics <span aria-hidden="true">·</span> Service Menu
              </p>
              <h1
                className="font-display mt-2 text-balance font-semibold tracking-tight text-[#18293D]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Conservative treatments, natural results
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#46576B]">
                Every service is performed personally by Christina Wardle, BSN, RN with a focus on
                long-term skin health, vascular safety, and subtle facial harmony.
              </p>
            </div>

            <a
              href={CLINIC_CONFIG.bookingPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center self-start rounded-md bg-[#18293D] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#243A54] lg:self-auto"
            >
              Book Now
            </a>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter treatments by category"
            className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#E6E0D6] pt-6"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(option)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#18293D] text-white'
                      : 'border border-[#E6E0D6] bg-white text-[#46576B] hover:border-[#825E1E] hover:text-[#18293D]'
                  }`}
                >
                  {option === 'All' ? 'All Treatments (8)' : option}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete 8-Treatment Directory */}
      <section className="border-b border-[#E6E0D6] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="divide-y divide-[#E6E0D6]">
            {visibleTreatments.map((treatment) => (
              <article
                key={treatment.id}
                className="grid grid-cols-1 gap-6 py-10 first:pt-2 last:pb-2 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <p className="text-xs font-medium text-[#825E1E]">
                    {treatment.number}. {treatment.category}
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#18293D] sm:text-3xl">
                    {treatment.name}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-[#46576B]">{treatment.subtitle}</p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-[#46576B]">
                    {treatment.description}
                  </p>
                </div>

                <div className="flex items-start lg:col-span-3 lg:justify-end">
                  <a
                    href={CLINIC_CONFIG.bookingPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[#18293D] bg-transparent px-5 py-2.5 text-sm font-medium text-[#18293D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#18293D] hover:text-white"
                  >
                    Book This Treatment
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Patient & AI-SEO FAQ Section */}
      <section id="faq" className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-left">
            <p className="text-sm font-medium text-[#825E1E]">Frequently Asked Questions</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-semibold tracking-tight text-[#18293D] sm:text-4xl">
              Clear answers before your first visit
            </h2>
            <p className="mt-3 text-base text-[#46576B]">
              Helpful guidance on neurotoxins, regenerative PRF, and what to expect at our South
              Reno practice.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E6E0D6] border-y border-[#E6E0D6]">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-panel`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[#18293D] hover:text-[#825E1E] cursor-pointer transition-colors sm:text-lg"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#46576B] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#825E1E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      className="pb-6 pr-8 text-base leading-relaxed text-[#46576B]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
