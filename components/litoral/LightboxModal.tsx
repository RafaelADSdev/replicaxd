'use client';

import { useEffect, useRef } from 'react';
import { CloseIcon } from '@/components/litoral/BrandIcons';
import type { LightboxPayload } from '@/components/litoral/ProductMediaSections';

interface LightboxModalProps {
  payload: LightboxPayload | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function LightboxModal({ payload, onClose, onStep }: LightboxModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const open = payload !== null && payload.images.length > 0;

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') {
        onStep(1);
        return;
      }
      if (e.key === 'ArrowLeft') {
        onStep(-1);
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const buttons = Array.from(modalRef.current.querySelectorAll('button'));
        if (!buttons.length) return;
        const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const nextIdx = e.shiftKey
          ? idx <= 0
            ? buttons.length - 1
            : idx - 1
          : idx === buttons.length - 1
            ? 0
            : idx + 1;
        e.preventDefault();
        buttons[nextIdx].focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose, onStep]);

  if (!open || !payload) {
    return null;
  }

  const total = payload.images.length;
  const currentImg = payload.images[payload.index];
  const caption = payload.captions[payload.index] || '';

  return (
    <div
      className="lightbox-backdrop"
      id="lb"
      role="dialog"
      aria-modal="true"
      aria-label={payload.alt}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={modalRef} className="lightbox">
        <button
          ref={closeBtnRef}
          type="button"
          className="icon-btn lightbox-close"
          aria-label="Fechar visualização"
          onClick={onClose}
        >
          <CloseIcon width={18} height={18} />
        </button>

        <figure>
          <img
            src={currentImg}
            alt={`${payload.alt}${caption ? ` — ${caption}` : ''} (${payload.index + 1} de ${total})`}
          />
          <div className="gallery-controls">
            {total > 1 ? (
              <button type="button" onClick={() => onStep(-1)}>
                Anterior
              </button>
            ) : (
              <span />
            )}
            <span className="lightbox-meta">
              {caption ? `${caption} · ` : ''}
              {payload.index + 1} / {total}
            </span>
            {total > 1 ? (
              <button type="button" onClick={() => onStep(1)}>
                Seguinte
              </button>
            ) : (
              <span />
            )}
          </div>
        </figure>
      </div>
    </div>
  );
}
