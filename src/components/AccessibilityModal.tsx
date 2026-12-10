import { useRef } from 'react';
import { X } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface AccessibilityModalProps {
  isOpen: boolean;
  largeText: boolean;
  reduceMotion: boolean;
  onToggleLargeText: () => void;
  onToggleReduceMotion: () => void;
  onClose: () => void;
}

export function AccessibilityModal({
  isOpen,
  largeText,
  reduceMotion,
  onToggleLargeText,
  onToggleReduceMotion,
  onClose,
}: AccessibilityModalProps) {
  const dialogContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useDialogA11y(isOpen, onClose, dialogContainerRef, closeButtonRef);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18293D]/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogContainerRef}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-6 shadow-xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6E0D6] pb-4">
          <div>
            <p className="text-xs font-medium text-[#825E1E]">ADA &amp; WCAG 2.1 AA</p>
            <h2
              id="a11y-modal-title"
              className="font-display mt-1 text-2xl font-semibold text-[#18293D]"
            >
              Accessibility Statement &amp; Preferences
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close accessibility dialog"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#E6E0D6] bg-white text-[#18293D] hover:border-[#825E1E] cursor-pointer transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div className="rounded-lg border border-[#E6E0D6] bg-white p-4">
            <h3 className="text-sm font-medium text-[#18293D]">Display Controls</h3>
            <div className="mt-3 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#18293D]">Larger Text Size</p>
                  <p className="text-xs text-[#46576B]">Increases base reading size by 12.5%</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={largeText}
                  onClick={onToggleLargeText}
                  className={`min-h-[40px] min-w-[76px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    largeText
                      ? 'bg-[#18293D] text-white'
                      : 'border border-[#E6E0D6] bg-[#FAF8F5] text-[#18293D]'
                  }`}
                >
                  {largeText ? 'On' : 'Off'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#E6E0D6] pt-3">
                <div>
                  <p className="text-sm font-medium text-[#18293D]">Reduce Motion</p>
                  <p className="text-xs text-[#46576B]">Disables smooth scroll and UI transitions</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={reduceMotion}
                  onClick={onToggleReduceMotion}
                  className={`min-h-[40px] min-w-[76px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    reduceMotion
                      ? 'bg-[#18293D] text-white'
                      : 'border border-[#E6E0D6] bg-[#FAF8F5] text-[#18293D]'
                  }`}
                >
                  {reduceMotion ? 'On' : 'Off'}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-[#46576B]">
            <h3 className="font-medium text-[#18293D]">Our Commitment</h3>
            <p>
              {CLINIC_CONFIG.brandName} is committed to ensuring digital accessibility for people
              with disabilities. This website is engineered to align with WCAG 2.1 Level AA
              standards, including keyboard navigation, high-contrast typography, semantic
              landmarks, and screen-reader-friendly controls.
            </p>
            <p>
              If you experience any difficulty accessing information or scheduling an appointment,
              please contact us at{' '}
              <span className="font-medium text-[#18293D]">{CLINIC_CONFIG.emailDisplay}</span> and
              we will gladly assist you directly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
