'use client';

import { useEffect, useState } from 'react';
import { BRAND_DIR, buildWhatsAppUrl } from '@/lib/litoral/catalog';

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav id="nav" className={scrolled ? 's' : undefined}>
      <div className="wrap">
        <a className="logo" href="#" aria-label="Stüpp por Nogueira — início">
          <img className="l1" src={`${BRAND_DIR}logo-light.png`} alt="Stüpp por Nogueira" />
          <img className="l2" src={`${BRAND_DIR}logo-dark.png`} alt="" />
        </a>
        <div className="nav-r">
          <a className="lk" href="#busca">
            Empreendimentos
          </a>
          <a
            className="pill"
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Coordenação
          </a>
        </div>
      </div>
    </nav>
  );
}
