interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Selected Work', target: 'portfolio' },
  { label: 'Services', target: 'services' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#171717] text-[#F5F2EC] border-t border-[#F5F2EC]/15 py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#F5F2EC]/15">
          <div>
            <p className="font-serif text-2xl sm:text-3xl tracking-[0.06em] font-normal text-[#F5F2EC]">
              NORA EZE
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#D9D3C9] mt-2 leading-relaxed">
              Wedding and Celebration Photographer, Lagos, Nigeria
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.target);
                }}
                className="text-xs uppercase tracking-[0.14em] text-[#D9D3C9] hover:text-[#F5F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="pt-6 text-xs text-[#D9D3C9]/70">
          Fictional photography portfolio concept created for demonstration. No real commissioned clients, past events or awards are claimed.
        </p>
      </div>
    </footer>
  );
}
