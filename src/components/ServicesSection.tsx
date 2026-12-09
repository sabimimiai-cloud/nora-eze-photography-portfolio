import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (photographyType: string) => void;
}

export function ServicesSection({
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-16 py-16 sm:py-28 bg-[#D9D3C9]/30 text-[#171717] border-b border-[#D9D3C9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D9D3C9] mb-12">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.18em] text-[#747765] mb-3">
              Services
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.015em]">
              How We Can Work Together
            </h2>
          </div>

          <p className="text-sm text-[#171717]/80 max-w-md leading-relaxed">
            Weddings, celebrations and family portraits come first. I also take on a limited number of brand and commercial bookings each season in Nigeria and abroad.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
          {SERVICES.map((service) => (
            <article key={service.id} className="flex flex-col justify-between min-w-0">
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#D9D3C9]/45 mb-5">
                  <ResilientImage
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    width={service.width}
                    height={service.height}
                    fallbackTitle={service.title}
                    className={`w-full h-full object-cover ${service.objectPosition || 'object-center'}`}
                  />
                </div>

                <p className="text-[11px] uppercase tracking-[0.14em] text-[#747765] mb-1.5">
                  {service.tierLabel}
                </p>

                <h3 className="font-serif text-2xl font-normal text-[#171717] mb-2.5">
                  {service.title}
                </h3>

                <p className="text-sm text-[#171717]/80 leading-relaxed mb-5">
                  {service.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#D9D3C9]">
                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.bookingType)}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-[#171717] hover:text-[#A7835B] py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Check Date Availability</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
