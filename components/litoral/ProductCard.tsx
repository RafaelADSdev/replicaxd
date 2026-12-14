import {
  ArrowUpRightIcon,
  BuildingIcon,
  MapPinIcon,
  WavesIcon,
} from '@/components/litoral/BrandIcons';
import { BRAND_DIR, POLOS, refTxt } from '@/lib/litoral/catalog';
import type { Produto } from '@/lib/litoral/types';

interface ProductCardProps {
  item: Produto;
}

export function ProductCard({ item }: ProductCardProps) {
  const ref = refTxt(item);
  const tags = item.tags.map((x) => x.t);

  return (
    <a
      className={`property-card${item.axis ? ' axis' : ''}`}
      href={`#p-${item.slug}`}
    >
      <div className="property-photo">
        {item.photos[0] ? (
          <img loading="lazy" decoding="async" src={item.photos[0]} alt={item.n} />
        ) : (
          <div className="property-photo-empty">Imagens em breve</div>
        )}
        <span className="badge">{item.fl}</span>
        {item.axis ? (
          <span className="badge-axis">
            <img src={`${BRAND_DIR}axis-mark.png`} alt="" />
            Axis
          </span>
        ) : null}
        {tags.length > 0 ? (
          <div className="property-tags">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="property-info">
        <div className="location">
          <MapPinIcon width={13} height={13} />
          <span>{POLOS[item.p]}</span>
        </div>
        <h3>{item.n}</h3>
        <div className="property-specs">
          <span>
            <BuildingIcon width={14} height={14} />
            {item.tip}
          </span>
          {item.mar ? (
            <span>
              <WavesIcon width={14} height={14} />
              {item.mar}
            </span>
          ) : (
            <span>{item.c}</span>
          )}
        </div>

        <div className="property-bottom">
          <div>
            <small>{ref ? 'Valor de referência' : 'Condições comerciais'}</small>
            {ref ? (
              <strong>A partir de {ref}</strong>
            ) : item.cadastro ? (
              <strong>Cadastro de interessados</strong>
            ) : (
              <strong>Sob consulta</strong>
            )}
          </div>
          <span className="round-link" aria-hidden="true">
            <ArrowUpRightIcon width={15} height={15} />
          </span>
        </div>
      </div>
    </a>
  );
}
