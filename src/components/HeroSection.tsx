import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE, HERO_VIDEO } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreWork: () => void;
  onBookSession: () => void;
}

export function HeroSection({ onExploreWork, onBookSession }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoPlaybackUnavailable, setVideoPlaybackUnavailable] = useState(false);

  useEffect(() => {
    const viewportQuery = window.matchMedia('(min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncViewport = () => setIsDesktopViewport(viewportQuery.matches);
    const syncMotion = () => setPrefersReducedMotion(motionQuery.matches);

    syncViewport();
    syncMotion();

    viewportQuery.addEventListener('change', syncViewport);
    motionQuery.addEventListener('change', syncMotion);

    return () => {
      viewportQuery.removeEventListener('change', syncViewport);
      motionQuery.removeEventListener('change', syncMotion);
    };
  }, []);

  const activeVideoSrc = isDesktopViewport ? HERO_VIDEO.desktopMp4 : HERO_VIDEO.mobileMp4;
  const shouldRenderVideo = !prefersReducedMotion && !videoPlaybackUnavailable;

  useEffect(() => {
    setIsVideoPlaying(false);
    const videoEl = videoRef.current;
    if (!shouldRenderVideo || !videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    const attemptPlay = videoEl.play();
    if (attemptPlay && typeof attemptPlay.catch === 'function') {
      attemptPlay.catch(() => {
        setVideoPlaybackUnavailable(true);
      });
    }
  }, [activeVideoSrc, shouldRenderVideo]);

  return (
    <section
      id="home"
      className="scroll-mt-16 relative min-h-[600px] sm:min-h-[680px] lg:min-h-[100svh] flex items-end lg:items-center bg-[#171717] text-[#F5F2EC] overflow-hidden pt-24 pb-14 lg:py-24"
    >
      <div className="absolute inset-0 pointer-events-none select-none">
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          width={HERO_IMAGE.width}
          height={HERO_IMAGE.height}
          loading="eager"
          fallbackTitle="Nora Eze, Nigerian Wedding and Celebration Photographer"
          className="w-full h-full object-cover object-[76%_22%] md:object-center"
        />

        {shouldRenderVideo && (
          <video
            key={activeVideoSrc}
            ref={videoRef}
            src={activeVideoSrc}
            poster={HERO_IMAGE.src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setIsVideoPlaying(true)}
            onError={() => setVideoPlaybackUnavailable(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
              isVideoPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/92 via-[#171717]/65 to-[#171717]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/30 to-[#171717]/30 lg:hidden"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-xl min-w-0">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#D9D3C9] mb-5 leading-relaxed">
            Nora Eze, Wedding and Celebration Photographer
          </p>

          <h1 className="font-serif text-[2.2rem] sm:text-5xl lg:text-[3.8rem] font-normal leading-[1.06] tracking-[-0.015em] text-[#F5F2EC] mb-5">
            Your wedding happens once. I will make sure you never forget how it felt.
          </h1>

          <p className="text-base sm:text-lg text-[#F5F2EC]/90 leading-relaxed max-w-lg mb-8 font-normal">
            I photograph traditional weddings, white weddings, pre-wedding shoots, bridal portraits, birthdays and family sessions. Based in Lagos, I travel across Nigeria and abroad for celebrations, and take on select fashion and brand shoots.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-9">
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center justify-center gap-2.5 bg-[#A7835B] hover:bg-[#b79269] text-[#171717] font-medium text-xs uppercase tracking-[0.14em] px-6 sm:px-7 py-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>See My Photographs</span>
              <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onBookSession}
              className="inline-flex items-center justify-center border border-[#F5F2EC]/55 hover:border-[#F5F2EC] hover:bg-[#F5F2EC]/10 text-[#F5F2EC] font-medium text-xs uppercase tracking-[0.14em] px-6 sm:px-7 py-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Your Photography Session
            </button>
          </div>

          <p className="text-xs uppercase tracking-[0.16em] text-[#D9D3C9] pt-4 border-t border-[#F5F2EC]/20 max-w-md leading-relaxed">
            Based in Lagos, Nigeria. Available across Nigeria and worldwide.
          </p>
        </div>
      </div>
    </section>
  );
}
