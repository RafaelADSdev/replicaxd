'use client';

import { ArrowUpRightIcon, ChatBubbleIcon } from '@/components/litoral/BrandIcons';
import {
  BRAND_ADDRESS,
  BRAND_CRECI,
  BRAND_LOGO,
  BRAND_NAME,
  BRAND_PHONE_DISPLAY,
  BRAND_PHONE_FIXED,
  BRAND_SOCIAL,
  BRAND_TAGLINE,
  buildWhatsAppUrl,
} from '@/lib/litoral/catalog';
import type { FilterState } from '@/lib/litoral/types';

interface ContactFooterProps {
  onQuickNavigate: (
    patch?: Partial<FilterState>,
    targetId?: 'busca' | 'destaque' | 'contato' | 'top',
  ) => void;
}

export function ContactFooter({ onQuickNavigate }: ContactFooterProps) {
  const waUrl = buildWhatsAppUrl();

  return (
    <>
      <footer className="site-footer" id="contato">
        <div className="container footer-top">
          <div className="footer-col">
            <a
              className="footer-brand"
              href="#"
              aria-label={`${BRAND_NAME} — início`}
              onClick={(e) => {
                e.preventDefault();
                onQuickNavigate(undefined, 'top');
              }}
            >
              <img src={BRAND_LOGO} width={186} height={67} alt={BRAND_NAME} />
            </a>
            <p>{BRAND_TAGLINE}</p>
            <span>{BRAND_ADDRESS}</span>
          </div>

          <div className="footer-col">
            <strong>Regiões no litoral</strong>
            <button type="button" onClick={() => onQuickNavigate({ reg: 'TC' }, 'busca')}>
              Tamandaré e Carneiros
            </button>
            <button type="button" onClick={() => onQuickNavigate({ reg: 'MA' }, 'busca')}>
              Muro Alto
            </button>
            <button type="button" onClick={() => onQuickNavigate({ reg: 'PG' }, 'busca')}>
              Porto de Galinhas
            </button>
            <button type="button" onClick={() => onQuickNavigate({ reg: 'CU' }, 'busca')}>
              Cupe
            </button>
            <button type="button" onClick={() => onQuickNavigate({ reg: 'AL' }, 'busca')}>
              Litoral de Alagoas
            </button>
          </div>

          <div className="footer-col">
            <strong>Portfólio</strong>
            <button type="button" onClick={() => onQuickNavigate({}, 'busca')}>
              Todos os empreendimentos
            </button>
            <button type="button" onClick={() => onQuickNavigate(undefined, 'destaque')}>
              Destaque do momento
            </button>
            <button type="button" onClick={() => onQuickNavigate({ fase: 'Lançamento' }, 'busca')}>
              Lançamentos
            </button>
            <button type="button" onClick={() => onQuickNavigate({ mar: true }, 'busca')}>
              Beira-mar
            </button>
            <button type="button" onClick={() => onQuickNavigate({ axis: true }, 'busca')}>
              Produtos Axis
            </button>
          </div>

          <div className="footer-col">
            <strong>Atendimento Jairo Rocha</strong>
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp {BRAND_PHONE_DISPLAY} <ArrowUpRightIcon width={13} height={13} />
            </a>
            <a href="tel:+558121229393">Central {BRAND_PHONE_FIXED}</a>
            <a href={BRAND_SOCIAL.maps} target="_blank" rel="noopener noreferrer">
              Ver sede no mapa <ArrowUpRightIcon width={13} height={13} />
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © 2026 {BRAND_NAME} · {BRAND_CRECI}
          </span>

          <nav className="footer-social" aria-label="Redes sociais">
            <a
              href={BRAND_SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Instagram da Jairo Rocha"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M16.5 7.5h.01 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
              </svg>
            </a>
            <a
              href={BRAND_SOCIAL.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="YouTube da Jairo Rocha"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 8.5A2.5 2.5 0 0 1 5 6.2C7 5.6 12 5.5 12 5.5s5 .1 7 .7a2.5 2.5 0 0 1 2.5 2.3C21.8 10.3 22 12 22 12s-.2 1.7-.5 3.5A2.5 2.5 0 0 1 19 17.8c-2 .6-7 .7-7 .7s-5-.1-7-.7a2.5 2.5 0 0 1-2.5-2.3C2.2 13.7 2 12 2 12s.2-1.7.5-3.5z M10 9.2v5.6l5-2.8-5-2.8z" />
              </svg>
            </a>
            <a
              href={BRAND_SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Facebook da Jairo Rocha"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href={BRAND_SOCIAL.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Google Maps da Jairo Rocha"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
              </svg>
            </a>
          </nav>

          <span>Valores, metragens e imagens de referência das construtoras · Sujeitos a confirmação</span>
        </div>
      </footer>

      <a
        className="chat-fab"
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com ${BRAND_NAME} no WhatsApp ${BRAND_PHONE_DISPLAY}`}
      >
        <ChatBubbleIcon width={19} height={19} />
        <span>Falar com a Jairo Rocha</span>
        <span className="online-dot" aria-hidden="true" />
      </a>
    </>
  );
}
