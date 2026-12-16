import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { LogoMark } from './LogoMark';
import { mailtoUrl, navItems, requestChat, site, whatsappUrl } from '../lib/site';
import './header.css';

const sectionIds = navItems.map((item) => item.href.slice(1));

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting);
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
        // Sayfa en üstteyken hiçbir bölüm aktif görünmesin.
        if (![...visible.values()].some(Boolean)) setActiveId(null);
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    const onScrollTop = () => {
      if (window.scrollY < 200) setActiveId(null);
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const openChatFromMenu = () => {
    setOpen(false);
    requestChat();
  };

  return (
    <>
      <header className={`site-header on-dark ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="shell header-inner">
        <a href="#top" className="brand" aria-label="Bonus Nakliyat — sayfa başına dön">
          <LogoMark className="brand-mark" />
          <span className="brand-type">
            <span className="brand-name">bonus</span>
            <span className="brand-sub">NAKLİYAT</span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Sayfa bölümleri">
          {navItems.map((item) => {
            const id = item.href.slice(1);
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="header-note">
            <span className="header-note-dot" aria-hidden="true" />
            81 ilde sevkiyat
          </span>
          <button type="button" className="btn btn-red btn-sm" onClick={requestChat}>
            Hızlı teklif
            <span className="btn-icon">
              <Icon name="arrow-up-right" size={16} />
            </span>
          </button>
        </div>

        <button
          type="button"
          className="menu-toggle lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu on-dark lg:hidden ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="mobile-nav" aria-label="Mobil menü">
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} className="mobile-nav-link" onClick={closeMenu}>
              <span className="mobile-nav-index">0{index + 1}</span>
              <span>{item.label}</span>
              <Icon name="arrow-up-right" size={22} className="mobile-nav-arrow" />
            </a>
          ))}
        </nav>

        <div className="mobile-menu-foot">
          <p className="mobile-menu-title">Yükünüz için hızlı teklif alın</p>
          <p className="mobile-menu-copy">
            Yük tipi, çıkış-varış noktası ve mühür ihtiyacını kısaca yazın; araç planıyla dönüş
            yapalım.
          </p>
          <button type="button" className="btn btn-red" onClick={openChatFromMenu}>
            Hızlı teklif
            <span className="btn-icon">
              <Icon name="arrow-up-right" size={18} />
            </span>
          </button>
          <div className="mobile-menu-links">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={17} />
              WhatsApp
            </a>
            <a href={mailtoUrl()}>
              <Icon name="mail" size={17} />
              {site.email}
            </a>
            <a href={site.phoneHref}>
              <Icon name="phone" size={17} />
              {site.phoneDisplay}
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={17} />
              {site.instagramDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
