'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUpRightIcon,
  ChatBubbleIcon,
  CloseIcon,
  JairoRochaMark,
  MenuIcon,
} from '@/components/litoral/BrandIcons';
import { BRAND_LOGO, BRAND_NAME } from '@/lib/litoral/catalog';
import type { FilterState } from '@/lib/litoral/types';

interface SiteNavProps {
  onQuickNavigate: (
    patch?: Partial<FilterState>,
    targetId?: 'busca' | 'destaque' | 'contato' | 'top',
  ) => void;
}

export function SiteNav({ onQuickNavigate }: SiteNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navigate = (
    patch?: Partial<FilterState>,
    targetId: 'busca' | 'destaque' | 'contato' | 'top' = 'busca',
  ) => {
    setMenuOpen(false);
    onQuickNavigate(patch, targetId);
  };

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner">
        <div className="brand-emblem">
          <div className="brand-emblem__stage">
            <JairoRochaMark />
          </div>
          <a
            className="brand-emblem__wordmark"
            href="#"
            aria-label={`${BRAND_NAME} — página inicial`}
            onClick={(e) => {
              e.preventDefault();
              navigate(undefined, 'top');
            }}
          >
            <img src={BRAND_LOGO} width={186} height={67} alt={BRAND_NAME} />
          </a>
          <span className="brand-emblem__anniversary" aria-label="40 anos">
            <b>40</b>
            <small>anos</small>
          </span>
        </div>

        <nav
          id="main-nav"
          className={menuOpen ? 'open' : undefined}
          aria-label="Navegação principal"
        >
          <a
            href="#busca"
            onClick={(e) => {
              e.preventDefault();
              navigate({}, 'busca');
            }}
          >
            Empreendimentos
          </a>
          <a
            href="#destaque"
            onClick={(e) => {
              e.preventDefault();
              navigate(undefined, 'destaque');
            }}
          >
            Destaque
          </a>
          <button
            type="button"
            onClick={() => navigate({ fase: 'Lançamento' }, 'busca')}
          >
            Lançamentos
          </button>
          <button type="button" onClick={() => navigate({ mar: true }, 'busca')}>
            Beira-mar
          </button>
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              navigate(undefined, 'contato');
            }}
          >
            Contato <ArrowUpRightIcon width={14} height={14} />
          </a>
        </nav>

        <a
          className="header-contact btn"
          href="#contato"
          onClick={(e) => {
            e.preventDefault();
            navigate(undefined, 'contato');
          }}
        >
          Atendimento <ChatBubbleIcon width={16} height={16} />
        </a>

        <button
          id="menu-toggle"
          type="button"
          className="icon-btn mobile-menu"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
        </button>
      </div>
    </header>
  );
}
