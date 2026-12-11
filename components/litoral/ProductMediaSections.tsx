'use client';

import type { CSSProperties, SyntheticEvent } from 'react';
import type { Produto } from '@/lib/litoral/types';

export interface LightboxPayload {
  images: string[];
  index: number;
  alt: string;
  captions: string[];
}

interface ProductMediaSectionsProps {
  item: Produto;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ProductMediaSections({ item, onOpenLightbox }: ProductMediaSectionsProps) {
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
        <section className="pv-sec g">
          <div className="wrap">
            <span className="eyebrow">Imagens</span>
            <h2>Imagens para apresentar ao cliente</h2>
            <div className={`pv-gal n${Math.min(gal.length, 5)}`} id="gal">
              {gal.map((photo, idx) => {
                const caption = galCaps[idx] || '';
                return (
                  <button
                    key={`${photo}-${idx}`}
                    type="button"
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
                    {caption ? <span className="cp">{caption}</span> : null}
                  </button>
                );
              })}
            </div>
            <p className="cap">
              Imagens ilustrativas{item.cadastro ? '.' : ', do material de divulgação da construtora.'}
            </p>
          </div>
        </section>
      ) : null}

      {item.videos.length > 0 ? (
        <section className="pv-sec">
          <div className="wrap">
            <span className="eyebrow">Vídeos</span>
            <h2>Vídeos para apresentar ao cliente</h2>
            <div className="pv-vid">
              {item.videos.map((v) => (
                <figure
                  key={v.src}
                  style={{ '--ar': `${v.w}/${v.h}` } as CSSProperties}
                  className={v.h > v.w ? 'vert' : undefined}
                >
                  <div className="vbox">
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
          </div>
        </section>
      ) : null}

      {item.mapas.length > 0 ? (
        <section className="pv-sec">
          <div className="wrap">
            <span className="eyebrow">Localização e implantação</span>
            <h2>Onde fica e como é o loteamento</h2>
            <div className="pv-map" id="mapas">
              {item.mapas.map((m, idx) => (
                <button
                  key={`${m.src}-${idx}`}
                  type="button"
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
                  <span className="cp">{m.t}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {lot ? (
        <section className="pv-sec g">
          <div className="wrap pv-two">
            <div>
              <span className="eyebrow">Metragem dos lotes</span>
              <h2>{lot.total} lotes residenciais</h2>
              <p className="obs">Faixas de área conforme o mapa do material de treinamento.</p>
            </div>
            <table className="pv-tab">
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
          </div>
        </section>
      ) : null}

      {item.plantas.length > 0 ? (
        <section className="pv-sec">
          <div className="wrap">
            <span className="eyebrow">Plantas</span>
            <h2>Tipologias e plantas</h2>
            <div className="pv-plan" id="plan">
              {item.plantas.map((planta, idx) => (
                <button
                  key={`${planta}-${idx}`}
                  type="button"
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
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
