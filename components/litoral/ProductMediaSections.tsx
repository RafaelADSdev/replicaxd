'use client';

import type { CSSProperties, SyntheticEvent } from 'react';
import { BookOpenIcon } from '@/components/litoral/BrandIcons';
import { ProductCard } from '@/components/litoral/ProductCard';
import type { Produto } from '@/lib/litoral/types';

export interface LightboxPayload {
  images: string[];
  index: number;
  alt: string;
  captions: string[];
}

interface ProductMediaSectionsProps {
  item: Produto;
  related: Produto[];
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ProductMediaSections({
  item,
  related,
  onOpenLightbox,
}: ProductMediaSectionsProps) {
  const gal = item.photos.slice(1);
  const galCaps = item.caps.slice(1);
  const lot = item.facts?.lotes;

  const handleVideoPlay = (e: SyntheticEvent<HTMLVideoElement>) => {
    const current = e.currentTarget;
    const prodRoot = current.closest('#prod');
    if (!prodRoot) return;
    prodRoot.querySelectorAll('video').forEach((video) => {
      if (video !== current) video.pause();
    });
  };

  return (
    <>
      {gal.length > 0 ? (
        <section className="detail-media-section">
          <h2>Imagens para apresentar ao cliente</h2>
          <div className="media-gallery-grid" id="gal">
            {gal.map((photo, idx) => {
              const caption = galCaps[idx] || '';
              return (
                <button
                  key={`${photo}-${idx}`}
                  type="button"
                  className="media-shot-btn"
                  aria-label={`Ampliar: ${caption || `imagem ${idx + 1}`}`}
                  onClick={() =>
                    onOpenLightbox({
                      images: gal,
                      index: idx,
                      alt: item.n,
                      captions: galCaps,
                    })
                  }
                >
                  <img
                    loading="lazy"
                    src={photo}
                    alt={`${item.n} — ${caption || `imagem ${idx + 1}`}`}
                  />
                  {caption ? <span className="media-shot-cap">{caption}</span> : null}
                </button>
              );
            })}
          </div>
          <p className="media-note">
            Imagens ilustrativas{item.cadastro ? '.' : ', do material de divulgação da construtora.'}
          </p>
        </section>
      ) : null}

      {item.videos.length > 0 ? (
        <section className="detail-media-section">
          <h2>Vídeos para apresentar ao cliente</h2>
          <div className="videos-grid">
            {item.videos.map((v) => (
              <figure
                key={v.src}
                style={{ '--ar': `${v.w}/${v.h}` } as CSSProperties}
                className={`video-card${v.h > v.w ? ' vert' : ''}`}
              >
                <div className="video-box">
                  <video
                    controls
                    preload="none"
                    playsInline
                    controlsList="nodownload noplaybackrate"
                    disablePictureInPicture
                    poster={v.poster}
                    aria-label={v.t}
                    onPlay={handleVideoPlay}
                  >
                    <source src={v.src} type="video/mp4" />
                    Seu navegador não reproduz este vídeo.
                  </video>
                </div>
                <figcaption>{v.t}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {item.mapas.length > 0 ? (
        <section className="detail-media-section">
          <h2>Localização e implantação</h2>
          <div className="plans-grid" id="mapas">
            {item.mapas.map((m, idx) => (
              <button
                key={`${m.src}-${idx}`}
                type="button"
                className="plan-shot-btn"
                aria-label={`Ampliar: ${m.t}`}
                onClick={() =>
                  onOpenLightbox({
                    images: item.mapas.map((x) => x.src),
                    index: idx,
                    alt: item.n,
                    captions: item.mapas.map((x) => x.t),
                  })
                }
              >
                <img loading="lazy" src={m.src} alt={m.t} />
                <span>{m.t}</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {lot ? (
        <section className="detail-media-section">
          <h2>Metragem dos {lot.total} lotes residenciais</h2>
          <p className="media-note" style={{ marginBottom: 16 }}>
            Faixas de área conforme o mapa oficial do loteamento.
          </p>
          <table className="lot-table">
            <thead>
              <tr>
                <th>Faixa de área</th>
                <th>Lotes</th>
              </tr>
            </thead>
            <tbody>
              {lot.faixas.map(([fx, qty]) => (
                <tr key={fx}>
                  <td>{fx}</td>
                  <td>{qty}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>Total de lotes residenciais</td>
                <td>{lot.total}</td>
              </tr>
            </tfoot>
          </table>
        </section>
      ) : null}

      {item.plantas.length > 0 ? (
        <section className="detail-media-section">
          <h2>Tipologias e plantas</h2>
          <div className="plans-grid" id="plan">
            {item.plantas.map((planta, idx) => (
              <button
                key={`${planta}-${idx}`}
                type="button"
                className="plan-shot-btn"
                aria-label={`Ampliar planta ${idx + 1}`}
                onClick={() =>
                  onOpenLightbox({
                    images: item.plantas,
                    index: idx,
                    alt: `${item.n} — planta`,
                    captions: [],
                  })
                }
              >
                <img loading="lazy" src={planta} alt={`Planta ${idx + 1}`} />
                <span>Planta {idx + 1} · Clique para ampliar</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {!item.cadastro ? (
        <section className="detail-media-section">
          <div className="media-panel">
            <div className="media-panel-copy">
              <h3>Book do empreendimento</h3>
              <p>
                {item.urls.length > 0
                  ? 'Acesse o material oficial completo da construtora com memorial descritivo, implantação e pranchas.'
                  : 'O book digital deste empreendimento ainda não foi liberado pela construtora.'}
              </p>
            </div>
            {item.urls.length > 0 ? (
              <div className="media-panel-actions">
                {item.urls.map((url, idx) => (
                  <a
                    key={url}
                    className="btn"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BookOpenIcon width={16} height={16} />
                    {item.urls.length > 1 ? `Book ${idx + 1}` : 'Abrir book'}
                  </a>
                ))}
              </div>
            ) : (
              <span className="nobook">Material em breve</span>
            )}
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="related-section">
          <h2>Empreendimentos na mesma região</h2>
          <div className="property-grid">
            {related.map((relItem) => (
              <ProductCard key={relItem.slug} item={relItem} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
