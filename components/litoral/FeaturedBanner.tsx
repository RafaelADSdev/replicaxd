import { ArrowUpRightIcon } from '@/components/litoral/BrandIcons';
import { BRAND_DIR } from '@/lib/litoral/catalog';
import type { Produto } from '@/lib/litoral/types';

interface FeaturedBannerProps {
  item: Produto | undefined;
}

export function FeaturedBanner({ item }: FeaturedBannerProps) {
  if (!item) return null;
  const f = item.facts;

  return (
    <section
      className={item.axis ? 'coast-section axis' : 'coast-section'}
      id="destaque"
      aria-label="Destaque do momento"
    >
      <div className="container coast-layout">
        <div className="coast-copy">
          <h2>
            {item.n} <em>{item.loc}</em>
          </h2>
          <div className="coast-meta-pills">
            <span className="coast-pill">Destaque do momento · {item.fase}</span>
            {item.mar ? <span className="coast-pill">{item.mar}</span> : null}
          </div>
          <p>{f?.resumo || ''}</p>
          {f?.numeros?.length ? (
            <div className="coast-metrics">
              {f.numeros.map(([num, label]) => (
                <div key={`${num}-${label}`}>
                  <b>{num}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          ) : null}
          <div className="coast-actions">
            <a className="btn" href={`#p-${item.slug}`}>
              Ver o empreendimento
            </a>
            {item.axis ? (
              <div className="coast-axis">
                <span>Coordenação comercial</span>
                <img
                  src={`${BRAND_DIR}axis-logo-branca.svg`}
                  alt="Axis Inteligência Imobiliária"
                />
              </div>
            ) : null}
          </div>
        </div>

        <a className="coast-image" href={`#p-${item.slug}`}>
          {item.photos[0] ? <img src={item.photos[0]} alt={item.n} /> : null}
          <div className="coast-image-caption">
            <div>
              {item.c}
              <small>{item.tip}</small>
            </div>
            <span className="round-link" aria-hidden="true">
              <ArrowUpRightIcon width={16} height={16} />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
