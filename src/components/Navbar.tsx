import { useEffect, useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const WHATSAPP_URL = 'https://wa.me/923001274712';

export default function Navbar({ cartCount, onOpenCart, onScrollToSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'quiz', label: 'Combos' },
    { id: 'builder', label: 'Build' },
    { id: 'menu', label: 'Menu' },
    { id: 'story-and-reviews', label: 'Reviews' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#101010]/92 border-b border-white/10 backdrop-blur-xl shadow-2xl shadow-black/25' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          onClick={() => handleLinkClick('home')}
          className="group flex items-center gap-3 text-left"
          aria-label="Go to YumYard home"
        >
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#ff5e14] text-sm font-black text-white shadow-lg shadow-[#ff5e14]/20">
            YY
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-black tracking-tight text-white">YumYard</span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.24em] text-neutral-400">
              Smash Burgers
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="rounded-full px-4 py-2 text-sm font-semibold text-neutral-300 transition hover:bg-white/8 hover:text-white"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-black text-[#062b14] shadow-lg shadow-[#25D366]/15 transition hover:-translate-y-0.5 hover:bg-[#32e276] sm:inline-flex"
          >
            WhatsApp
          </a>
          <button
            onClick={onOpenCart}
            className="relative rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/[0.1]"
          >
            Basket
            {cartCount > 0 && (
              <span className="ml-2 rounded-full bg-[#ff5e14] px-2 py-0.5 text-[11px] font-black text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-2.5 text-xs font-black uppercase tracking-wide text-white md:hidden"
          >
            {isMobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#101010]/96 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="rounded-2xl px-4 py-3 text-left text-sm font-bold text-neutral-200 hover:bg-white/[0.06]"
              >
                {link.label}
              </button>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-[#25D366] px-4 py-3 text-sm font-black text-[#062b14]"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
