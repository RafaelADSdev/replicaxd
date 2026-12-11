import { BRAND_DIR, POLOS, refTxt } from '@/lib/litoral/catalog';
import type { Produto } from '@/lib/litoral/types';

interface ProductCardProps {
  item: Produto;
}

export function ProductCard({ item }: ProductCardProps) {
  const ref = refTxt(item);
  const tags = item.tags.map((x) => x.t);

  return (
    <a className={`card${item.axis ? ' axis' : ''}`} href={`#p-${item.slug}`}>
      <div className="ph">
        {item.photos[0] ? (
          <img loading="lazy" decoding="async" src={item.photos[0]} alt={item.n} />
        ) : (
          <div className="nf">Imagens em breve</div>
        )}
        <span className="fl">{item.fl}</span>
        {item.axis ? (
          <span className="ax">
            <img src={`${BRAND_DIR}axis-mark.png`} alt="" />
            Axis
          </span>
        ) : null}
        {tags.length > 0 ? (
          <div className="tgs">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="tx">
        <span className="reg">{POLOS[item.p]}</span>
        <h3>{item.n}</h3>
        <p>{item.tip}</p>
        <div className="ft">
          <span>{item.mar || item.c}</span>
          {ref ? (
            <b>A partir de {ref}</b>
          ) : item.cadastro ? (
            <b className="q">Cadastro de interessados</b>
          ) : (
            <b className="q">Valor sob consulta</b>
          )}
        </div>
      </div>
    </a>
  );
}
