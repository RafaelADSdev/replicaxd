'use client';

import { useEffect, useRef } from 'react';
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
    return <div className="modal lb" id="lb" />;
  }

  const total = payload.images.length;
  const currentImg = payload.images[payload.index];
  const caption = payload.captions[payload.index] || '';

  return (
    <div
      ref={modalRef}
      className="modal lb on"
      id="lb"
      role="dialog"
      aria-modal="true"
      aria-label={payload.alt}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="cl"
        aria-label="Fechar"
        onClick={onClose}
      >
        ×
      </button>
      {total > 1 ? (
        <>
          <button
            type="button"
            className="nv p"
            aria-label="Anterior"
            onClick={() => onStep(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="nv n"
            aria-label="Próxima"
            onClick={() => onStep(1)}
          >
            ›
          </button>
        </>
      ) : null}
      <figure>
        <img
          src={currentImg}
          alt={`${payload.alt}${caption ? ` — ${caption}` : ''} (${payload.index + 1} de ${total})`}
        />
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure>
    </div>
  );
}
