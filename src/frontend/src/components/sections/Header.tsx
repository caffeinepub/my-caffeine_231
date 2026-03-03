import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "장기렌트/리스 장점", href: "#reasons" },
  { label: "Q&A", href: "#qna" },
  { label: "웹툰", href: "#webtoon" },
  { label: "영상", href: "#video" },
];

interface HeaderProps {
  onOpenQuoteModal?: () => void;
}

export function Header({ onOpenQuoteModal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-dark/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#hero-section"
            className="flex items-center gap-2 flex-shrink-0"
            data-ocid="nav.logo_link"
          >
            <img
              src="/assets/generated/logo.dim_300x80.png"
              alt="JH Auto Solution"
              className="h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                className="text-white/80 hover:text-gold transition-colors text-sm font-medium"
                data-ocid={`nav.menu.link.${i + 1}`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="bg-gold hover:bg-gold-light text-navy font-bold px-5 py-2 rounded text-sm transition-colors"
              data-ocid="nav.quote_button"
            >
              견적 받기
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.mobile_menu_button"
            aria-label="메뉴 열기"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-white/80 hover:text-gold py-2 px-2 text-sm font-medium transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuoteModal?.();
              }}
              className="block w-full bg-gold hover:bg-gold-light text-navy font-bold px-4 py-2 rounded text-sm text-center transition-colors mt-2"
              data-ocid="nav.mobile_quote_button"
            >
              견적 받기
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
