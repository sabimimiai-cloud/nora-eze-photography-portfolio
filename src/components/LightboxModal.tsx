import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CONCEPT_PROJECTS, NORA_PORTRAIT } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  activePlateId: string | null;
  onClose: () => void;
  onSelectPlate: (plateId: string) => void;
}

interface PlateItem {
  id: string;
  title: string;
  categoryLabel: string;
  conceptLabel: string;
  imageSrc: string;
  imageAlt: string;
  momentCaption?: string;
}

const ALL_PLATES: PlateItem[] = [
  ...CONCEPT_PROJECTS.flatMap((project) => {
    const list: PlateItem[] = [
      {
        id: project.leadPhoto.id,
        title: project.title,
        categoryLabel: project.categoryLabel,
        conceptLabel: project.conceptLabel,
        imageSrc: project.leadPhoto.src,
        imageAlt: project.leadPhoto.alt,
        momentCaption: project.leadPhoto.momentCaption,
      },
    ];
    if (project.supportingPhotos) {
      for (const extra of project.supportingPhotos) {
        list.push({
          id: extra.id,
          title: project.title,
          categoryLabel: project.categoryLabel,
          conceptLabel: project.conceptLabel,
          imageSrc: extra.src,
          imageAlt: extra.alt,
          momentCaption: extra.momentCaption,
        });
      }
    }
    return list;
  }),
  {
    id: 'about-nora',
    title: 'Nora Eze, Lagos Studio',
    categoryLabel: 'Wedding and Celebration Photographer',
    conceptLabel: 'Concept Photography',
    imageSrc: NORA_PORTRAIT.src,
    imageAlt: NORA_PORTRAIT.alt,
  },
];

export function LightboxModal({
  activePlateId,
  onClose,
  onSelectPlate,
}: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const currentIndex = activePlateId
    ? ALL_PLATES.findIndex((plate) => plate.id === activePlateId)
    : -1;

  const activePlate = currentIndex >= 0 ? ALL_PLATES[currentIndex] : null;

  const goPrevious = () => {
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + ALL_PLATES.length) % ALL_PLATES.length;
    onSelectPlate(ALL_PLATES[prevIdx].id);
  };

  const goNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % ALL_PLATES.length;
    onSelectPlate(ALL_PLATES[nextIdx].id);
  };

  const isOpen = Boolean(activePlate);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        const prevIdx = (currentIndex - 1 + ALL_PLATES.length) % ALL_PLATES.length;
        onSelectPlate(ALL_PLATES[prevIdx].id);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (currentIndex + 1) % ALL_PLATES.length;
        onSelectPlate(ALL_PLATES[nextIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, onClose, onSelectPlate]);

  if (!activePlate) return null;

  const formattedIndex = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(ALL_PLATES.length).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activePlate.title} lightbox`}
      className="fixed inset-0 z-50 bg-[#171717]/96 text-[#F5F2EC] flex flex-col justify-between p-4 sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex items-center justify-between gap-4 max-w-7xl w-full mx-auto min-w-0">
        <div className="text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#D9D3C9] min-w-0 truncate">
          <span>{activePlate.categoryLabel}</span>
          <span aria-hidden="true" className="mx-2 text-[#A7835B]">·</span>
          <span>{activePlate.conceptLabel}</span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span className="text-xs font-mono tabular-nums tracking-wider text-[#D9D3C9]">
            {formattedIndex} / {formattedTotal}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex items-center justify-center w-11 h-11 border border-[#F5F2EC]/25 hover:border-[#F5F2EC] hover:bg-[#F5F2EC]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0 max-w-6xl w-full mx-auto"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <button
          type="button"
          onClick={goPrevious}
          aria-label="Previous photograph"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 mr-4 shrink-0 border border-[#F5F2EC]/20 hover:border-[#A7835B] hover:text-[#A7835B] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div className="relative max-h-[68vh] w-full flex items-center justify-center overflow-hidden">
          <ResilientImage
            src={activePlate.imageSrc}
            alt={activePlate.imageAlt}
            loading="eager"
            fallbackTitle={activePlate.title}
            className="max-h-[68vh] w-auto max-w-full object-contain select-none"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photograph"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 ml-4 shrink-0 border border-[#F5F2EC]/20 hover:border-[#A7835B] hover:text-[#A7835B] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div className="max-w-7xl w-full mx-auto border-t border-[#F5F2EC]/15 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-serif text-xl sm:text-3xl font-normal text-[#F5F2EC]">
            {activePlate.title}
          </h3>
          {activePlate.momentCaption && (
            <p className="text-xs uppercase tracking-[0.14em] text-[#A7835B] mt-1">
              {activePlate.momentCaption}
            </p>
          )}
        </div>

        <div className="flex sm:hidden items-center gap-3">
          <button
            type="button"
            onClick={goPrevious}
            aria-label="Previous photograph"
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#F5F2EC]/25 text-xs uppercase tracking-[0.14em] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#F5F2EC]/25 text-xs uppercase tracking-[0.14em] cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
