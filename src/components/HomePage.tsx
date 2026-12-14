import { ArrowRight } from 'lucide-react';
import {
  CLINIC_CONFIG,
  CLINIC_IMAGES,
  CREDIBILITY_METRICS,
  FOUNDER_BIO_PARAGRAPHS,
  TREATMENTS,
} from '../data/clinic';
import { ClinicImage } from './ClinicImage';
import type { PageRoute } from './Header';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredTreatments = TREATMENTS.filter((item) => item.featuredOnHome);

  const handleTreatmentsLink = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate('treatments');
  };

  return (
    <div>
      {/* Hero Section: Asymmetric Split + 4-Column Clinical Credibility Strip */}
      <section className="border-b border-[#E6E0D6]">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Proposition Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#825E1E]">
                {CLINIC_CONFIG.locationShort} <span aria-hidden="true">·</span> RN-Led Aesthetics Practice
              </p>

              <h1
                className="font-display mt-4 text-balance font-semibold tracking-tight text-[#18293D]"
                style={{ fontSize: 'clamp(2.15rem, 4.4vw, 3.85rem)', lineHeight: 1.08 }}
              >
                Subtle enhancements, timeless confidence.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#46576B] sm:text-lg">
                Conservative, regenerative aesthetic care in South Reno led by{' '}
                <strong className="font-medium text-[#18293D]">{CLINIC_CONFIG.founderName}</strong>.
                Grounded in over 16 years of Stanford and critical care nursing, every treatment is
                designed to refresh your features while keeping you looking unmistakably like yourself.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href={CLINIC_CONFIG.bookingPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-md bg-[#18293D] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#243A54]"
                >
                  Book Appointment
                </a>

                <a
                  href="/treatments"
                  onClick={handleTreatmentsLink}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#18293D] underline-offset-4 hover:text-[#825E1E] hover:underline whitespace-nowrap shrink-0 transition-colors duration-150"
                >
                  Explore All 8 Treatments
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Dominant Focal Media Column */}
            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-xl border border-[#E6E0D6] bg-white">
                <ClinicImage
                  src={CLINIC_IMAGES.heroTreatment.src}
                  alt={CLINIC_IMAGES.heroTreatment.alt}
                  className="aspect-[4/3] w-full object-cover object-center lg:aspect-auto lg:h-full lg:min-h-[460px]"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Clinical Credibility Strip */}
          <div className="mt-12 grid grid-cols-1 border-t border-[#E6E0D6] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {CREDIBILITY_METRICS.map((metric, idx) => (
              <div
                key={metric.value}
                className={`py-3 lg:py-0 ${
                  idx > 0 ? 'border-t border-[#E6E0D6] sm:border-t-0 lg:border-l lg:pl-8' : ''
                }`}
              >
                <p className="font-display text-2xl font-semibold text-[#18293D] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-[#46576B]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Treatments Preview */}
      <section className="border-b border-[#E6E0D6] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#825E1E]">Signature Treatments</p>
              <h2 className="font-display mt-2 text-balance text-3xl font-semibold tracking-tight text-[#18293D] sm:text-4xl">
                Precision aesthetic care tailored to your anatomy
              </h2>
            </div>
            <a
              href="/treatments"
              onClick={handleTreatmentsLink}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-[#E6E0D6] bg-[#FAF8F5] px-5 py-2.5 text-sm font-medium text-[#18293D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#825E1E] hover:text-[#825E1E] md:self-auto"
            >
              View Full Service Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Asymmetric Bento Grid of Featured Treatments */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            {featuredTreatments.map((item, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
              const surfaceClass =
                index === 0 ? 'bg-[#18293D] text-white border-[#18293D]' : 'bg-[#FAF8F5] text-[#18293D] border-[#E6E0D6]';

              return (
                <article
                  key={item.id}
                  className={`${spanClass} flex flex-col justify-between rounded-xl border p-6 sm:p-8 ${surfaceClass}`}
                >
                  <div>
                    <div
                      className={`text-xs font-medium ${
                        index === 0 ? 'text-[#DFC07C]' : 'text-[#825E1E]'
                      }`}
                    >
                      {item.number}. {item.category} <span aria-hidden="true">·</span> {item.subtitle}
                    </div>
                    <h3
                      className={`font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl ${
                        index === 0 ? 'text-white' : 'text-[#18293D]'
                      }`}
                    >
                      {item.name}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed sm:text-base ${
                        index === 0 ? 'text-slate-200' : 'text-[#46576B]'
                      }`}
                    >
                      {item.shortSummary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-current/10 pt-5">
                    <a
                      href={CLINIC_CONFIG.bookingPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[40px] items-center text-sm font-medium underline-offset-4 hover:underline whitespace-nowrap shrink-0 ${
                        index === 0 ? 'text-[#DFC07C]' : 'text-[#18293D] hover:text-[#825E1E]'
                      }`}
                    >
                      Book {item.name}
                    </a>
                    <a
                      href="/treatments"
                      onClick={handleTreatmentsLink}
                      className={`inline-flex min-h-[40px] items-center text-sm whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${
                        index === 0 ? 'text-slate-300 hover:text-white' : 'text-[#46576B] hover:text-[#18293D]'
                      }`}
                    >
                      Read Details
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Christina Wardle, BSN, RN */}
      <section id="about" className="border-b border-[#E6E0D6] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#E6E0D6] bg-white">
                <ClinicImage
                  src={CLINIC_IMAGES.founderPortrait.src}
                  alt={CLINIC_IMAGES.founderPortrait.alt}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#46576B]">
                <span className="font-medium text-[#18293D]">{CLINIC_CONFIG.founderName}</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_CONFIG.founderTitle}</span>
                <span aria-hidden="true">·</span>
                <span>Genoa &amp; South Reno</span>
              </div>
            </div>

            {/* Bio Narrative Column */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#825E1E]">Founder &amp; Aesthetic Injector Bio</p>
              <h2 className="font-display mt-2 text-balance text-3xl font-semibold tracking-tight text-[#18293D] sm:text-4xl">
                Meet {CLINIC_CONFIG.founderName}
              </h2>

              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#46576B]">
                {FOUNDER_BIO_PARAGRAPHS.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#E6E0D6] pt-6">
                <p className="text-xs font-medium text-[#825E1E]">Clinical Training &amp; Affiliations</p>
                <p className="mt-2 text-sm leading-relaxed text-[#18293D]">
                  Stanford University Medical Center (10+ Years) <span aria-hidden="true">·</span>{' '}
                  ICU &amp; Pre-Op / PACU Sedation Nursing <span aria-hidden="true">·</span>{' '}
                  National Laser and Injection Institute <span aria-hidden="true">·</span>{' '}
                  Advanced Hands-On Injector Mentorship
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inside the South Reno Suite & Closing CTA */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#825E1E]">The South Reno Treatment Room</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-semibold tracking-tight text-[#18293D] sm:text-4xl">
              A calm, private clinical space designed around comfort
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#46576B]">
              Conveniently located at 5443 Kietzke Ln. in South Reno for patients traveling from
              Reno, Carson Valley, Genoa, Minden, and Gardnerville.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <figure className="overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#FAF8F5]">
              <ClinicImage
                src={CLINIC_IMAGES.suiteChair.src}
                alt={CLINIC_IMAGES.suiteChair.alt}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-5 py-4 text-sm text-[#46576B]">
                Private South Reno treatment suite
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#FAF8F5]">
              <ClinicImage
                src={CLINIC_IMAGES.treatmentWithLogo.src}
                alt={CLINIC_IMAGES.treatmentWithLogo.alt}
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <figcaption className="px-5 py-4 text-sm text-[#46576B]">
                Unrushed, one-on-one medical precision
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#FAF8F5]">
              <ClinicImage
                src={CLINIC_IMAGES.patientGiftBag.src}
                alt={CLINIC_IMAGES.patientGiftBag.alt}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-5 py-4 text-sm text-[#46576B]">
                Thoughtful post-treatment care &amp; follow-up
              </figcaption>
            </figure>
          </div>

          {/* Quiet Conversion Strip */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-6 sm:p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#18293D] sm:text-3xl">
                Ready for an honest, zero-pressure plan?
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[#46576B] sm:text-base">
                Start with The Tini Touch Consult or book your next neurotoxin or SkinPen® session directly.
              </p>
            </div>
            <a
              href={CLINIC_CONFIG.bookingPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#18293D] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#243A54]"
            >
              Book Your Appointment
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
