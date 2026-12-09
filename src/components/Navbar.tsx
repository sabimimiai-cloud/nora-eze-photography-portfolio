import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Selected Work', target: 'portfolio' },
  { label: 'Services', target: 'services' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#F5F2EC] text-[#171717] border-b border-[#D9D3C9]'
          : 'bg-[#171717]/90 text-[#F5F2EC] border-b border-[#F5F2EC]/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8 min-w-0">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-xl sm:text-2xl tracking-[0.06em] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          NORA EZE
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.target}
              href={`#${item.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.target);
              }}
              className="text-xs uppercase tracking-[0.14em] font-medium whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-current transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
              scrolled || mobileOpen
                ? 'bg-[#171717] text-[#F5F2EC] hover:bg-[#A7835B]'
                : 'bg-[#F5F2EC] text-[#171717] hover:bg-[#D9D3C9]'
            }`}
          >
            Book Your Session
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F5F2EC] text-[#171717] border-t border-[#D9D3C9] px-5 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.target);
                }}
                className="min-h-[44px] flex items-center text-sm uppercase tracking-[0.14em] font-medium border-b border-[#D9D3C9]/60 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-4 min-h-[44px] w-full bg-[#171717] text-[#F5F2EC] text-xs uppercase tracking-[0.14em] font-medium cursor-pointer hover:bg-[#A7835B] transition-colors"
            >
              Book Your Session
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
