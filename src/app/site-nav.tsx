'use client';

import { useEffect, useState } from 'react';

const links = [
  ['Migracja WordPress do Next.js i Astro', '/uslugi/migracja-wordpress-do-nextjs-astro'],
  ['Strony internetowe Nuxt', '/uslugi/strony-internetowe-nuxt'],
  ['Strony WordPress', '/uslugi/strony-wordpress'],
  ['Strony headless WordPress', '/uslugi/strony-headless-wordpress'],
];

export default function SiteNav() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeServices = () => setServicesOpen(false);
  const closeMenu = () => { setMenuOpen(false); closeServices(); };

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [menuOpen]);

  return <>
    <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
      <span aria-hidden="true" className="mobile-menu-icon">{menuOpen ? '×' : '☰'}</span>
    </button>
    {menuOpen && <button type="button" className="mobile-menu-backdrop" aria-label="Zamknij menu" onClick={closeMenu} />}
    <nav id="main-nav" aria-label="Nawigacja główna" className="main-nav" data-open={menuOpen}>
    <a href="/" onClick={closeMenu}>Strona główna</a><a href="/blog" onClick={closeMenu}>Blog</a>
    <div className="nav-services" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeServices(); }}>
      <button type="button" aria-expanded={servicesOpen} aria-controls="services-menu" onClick={() => setServicesOpen(!servicesOpen)} onKeyDown={(e) => { if (e.key === 'Escape') closeServices(); }}>Usługi <span aria-hidden="true">⌄</span></button>
      <ul id="services-menu" className="services-menu" hidden={!servicesOpen}>
        {links.map(([label, href]) => <li key={href}><a href={href} onClick={closeMenu}>{label}</a></li>)}
      </ul>
    </div>
    <a href="/narzedzia" onClick={closeMenu}>Narzędzia</a><a href="/kontakt" onClick={closeMenu}>Kontakt</a>
  </nav>
  </>;
}
