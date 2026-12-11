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
      className={item.axis ? 'destaque axis' : 'destaque'}
      id="destaque"
      aria-label="Destaque do momento"
    >
      <div className="wrap">
        <a className="dest" href={`#p-${item.slug}`}>
          <div className="dt">
            <span className="eyebrow">Destaque do momento · {item.fase}</span>
            <h2>{item.n}</h2>
            <p className="lc">{item.loc}</p>
            <p className="rs">{f?.resumo || ''}</p>
            <div className="dn">
              {(f?.numeros || []).map(([num, label]) => (
                <div key={`${num}-${label}`}>
                  <b>{num}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <span className="btn">Ver o empreendimento</span>
            {item.axis ? (
              <div className="axw">
                <span>Coordenação comercial</span>
                <img
                  src={`${BRAND_DIR}axis-logo-branca.svg`}
                  alt="Axis Inteligência Imobiliária"
                />
              </div>
            ) : null}
          </div>
          <div className="dm">
            <img src={item.photos[0] || ''} alt={item.n} />
          </div>
        </a>
      </div>
    </section>
  );
}
