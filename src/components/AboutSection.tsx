import { ArrowDownRight, Expand } from 'lucide-react';
import { NORA_PORTRAIT } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onOpenLightbox: (plateId: string) => void;
  onBookSession: () => void;
}

export function AboutSection({ onOpenLightbox, onBookSession }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 py-16 sm:py-28 bg-[#171717] text-[#F5F2EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 min-w-0">
            <button
              type="button"
              onClick={() => onOpenLightbox('about-nora')}
              aria-label="View portrait of Nora Eze in lightbox"
              className="group relative block w-full aspect-[3/4] overflow-hidden bg-[#262626] cursor-pointer"
            >
              <ResilientImage
                src={NORA_PORTRAIT.src}
                alt={NORA_PORTRAIT.alt}
                width={NORA_PORTRAIT.width}
                height={NORA_PORTRAIT.height}
                fallbackTitle="Nora Eze"
                className="w-full h-full object-cover object-top transition-transform duration-300 ease-out md:group-hover:scale-[1.02]"
              />
              <span className="hidden md:inline-flex absolute bottom-3.5 right-3.5 items-center gap-2 bg-[#171717]/85 text-[#F5F2EC] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                <Expand className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>View</span>
              </span>
            </button>
          </div>

          <div className="lg:col-span-7 max-w-xl min-w-0">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A7835B] mb-4">
              About Nora
            </p>

            <h2 className="font-serif text-3xl sm:text-[2.65rem] font-normal leading-[1.1] tracking-[-0.015em] text-[#F5F2EC] mb-7">
              Your moments matter. I will make sure you remember them.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#D9D3C9] leading-relaxed">
              <p className="text-[#F5F2EC]">
                Hello, I am Nora Eze. I am a photographer based in Lagos, and I spend most of my weekends photographing traditional weddings, white weddings, bridal portraits, birthdays and families.
              </p>
              <p>
                You want photographs that feel like you, not stiff pictures where everyone looks uncomfortable. You also want someone you can trust to show up prepared, notice the small details and look after your family.
              </p>
              <p>
                That is how I work. Tell me what you are planning in Lagos, anywhere in Nigeria or abroad. I will listen closely, help you relax in front of the camera and give you photographs you will be proud to keep and share.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onBookSession}
                className="inline-flex items-center justify-center gap-2.5 bg-[#A7835B] hover:bg-[#b79269] text-[#171717] font-medium text-xs uppercase tracking-[0.14em] px-6 py-3.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get in Touch With Nora</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-8 pt-6 border-t border-[#F5F2EC]/15 text-xs uppercase tracking-[0.16em] text-[#D9D3C9]/85 leading-relaxed">
              Lagos, Nigeria. Available across Nigeria and worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
