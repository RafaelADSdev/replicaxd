'use client';

import { useRef, useState } from 'react';
import { ProductCard } from '@/components/litoral/ProductCard';
import {
  ProductMediaSections,
  type LightboxPayload,
} from '@/components/litoral/ProductMediaSections';
import { BRAND_DIR, POLOS, buildWhatsAppUrl } from '@/lib/litoral/catalog';
import type { Produto } from '@/lib/litoral/types';

interface ProductDetailProps {
  item: Produto;
  allProdutos: Produto[];
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ProductDetail({ item, allProdutos, onOpenLightbox }: ProductDetailProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const mailSpanRef = useRef<HTMLSpanElement | null>(null);

  const f = item.facts;
  const ref = f?.ref?.texto ? f.ref : null;
  const bg = item.photos[0];
  const cad = item.cadastro;

  const waMessage = cad
    ? `Olá! Sou corretor(a) da operação e quero cadastrar um interessado no ${item.n}.`
    : `Olá! Sou corretor(a) da operação e preciso da tabela e das condições do ${item.n}.`;
  const waUrl = buildWhatsAppUrl(waMessage);

  const factItems: Array<[string, string]> = [
    ['Construtora', item.c],
    ['Fase', item.fl],
    ['Distância do mar', item.mar],
    [cad ? 'Lotes' : 'Tipologias', item.tip],
    ['Entrega', f?.entrega || ''],
    [
      'Comercialização',
      f?.coordenacao ? f.coordenacao.replace(/^Coordenação comercial:\s*/, '') : '',
    ],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  const diferenciais = (f?.diferenciais || []).filter(Boolean);
  const related = allProdutos
    .filter((x) => x.p === item.p && x.slug !== item.slug && !x.destaque)
    .slice(0, 3);

  const handleCopyEmail = async (email: string) => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      ok = false;
    }
    if (!ok && mailSpanRef.current) {
      const range = document.createRange();
      range.selectNodeContents(mailSpanRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setCopyStatus(ok ? 'copied' : 'fallback');
    window.setTimeout(() => setCopyStatus('idle'), 2200);
  };

  const scrollToCadastro = () => {
    const el = document.getElementById('cadastro');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="prod" className={item.axis ? 'axis' : undefined}>
      <section className="pv-hero">
        {bg ? <img className="bg" src={bg} alt={item.n} /> : <div className="bg np" />}
        <a className="pv-back" href="#busca">
          ← Todos os empreendimentos
        </a>
        <div className="wrap">
          <div className="eyebrow">
            <i />
            <span>
              {POLOS[item.p]} · {item.fl}
              {cad ? ' · Uso interno' : ''}
            </span>
            {item.axis ? (
              <span className="axb">
                <img src={`${BRAND_DIR}axis-mark.png`} alt="" />
                Produto Axis
              </span>
            ) : null}
          </div>
          <h1>{item.n}</h1>
          <p>{item.loc}</p>
          <div className="row">
            <a className="btn" href={waUrl} target="_blank" rel="noopener noreferrer">
              {cad ? 'Cadastrar interesse' : 'Pedir tabela e condições'}
            </a>
            {cad ? (
              <button className="btn o" type="button" onClick={scrollToCadastro}>
                Como cadastrar
              </button>
            ) : item.urls[0] ? (
              <a
                className="btn o"
                href={item.urls[0]}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir book
              </a>
            ) : null}
          </div>
        </div>
      </section>

      {f?.numeros ? (
        <section className="pv-nums">
          <div className="wrap">
            {f.numeros.map(([num, label]) => (
              <div key={`${num}-${label}`}>
                <b>{num}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="pv-facts">
        <div className="wrap">
          {factItems.map(([label, val]) => (
            <div className="f" key={label}>
              <span>{label}</span>
              <b>{val}</b>
            </div>
          ))}
        </div>
      </section>

      {item.tags.length > 0 ? (
        <section className="pv-tipos">
          <div className="wrap">
            <span className="eyebrow">Diferenciais das unidades</span>
            <div className="lst">
              {item.tags.map((tag) => (
                <div key={tag.t}>
                  <span className="tg">{tag.t}</span>
                  <p>{tag.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {diferenciais.length > 0 || item.obs || f?.resumo ? (
        <section className="pv-sec">
          <div className="wrap pv-two">
            <div>
              <span className="eyebrow">O empreendimento</span>
              <h2>{f?.resumo || 'Em destaque'}</h2>
              {item.obs ? <p className="obs">{item.obs}</p> : null}
            </div>
            {diferenciais.length > 0 ? (
              <ul className="pv-list">
                {diferenciais.map((dif, idx) => (
                  <li key={`${idx}-${dif.slice(0, 24)}`}>{dif}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      <ProductMediaSections item={item} onOpenLightbox={onOpenLightbox} />

      {cad ? (
        <>
          <section className="pv-ref" id="cadastro">
            <div className="wrap">
              <span className="eyebrow">Valores</span>
              <div className="v sm">Ainda não divulgados</div>
              <p>
                Empreendimento em fase de cadastro de interessados. Não há tabela, reserva nem
                cobrança de valores antes do registro de incorporação.
              </p>
              {f?.cadastro ? (
                <div className="cad">
                  <h3>Como cadastrar um interessado</h3>
                  <p>Envie os dados abaixo para o e-mail de cadastro:</p>
                  <ul>
                    {f.cadastro.docs.map((doc) => (
                      <li key={doc}>{doc}</li>
                    ))}
                  </ul>
                  <div className="mail">
                    <span id="mailtxt" ref={mailSpanRef}>
                      {f.cadastro.email}
                    </span>
                    <button
                      type="button"
                      className="btn d"
                      onClick={() => handleCopyEmail(f.cadastro!.email)}
                    >
                      {copyStatus === 'copied'
                        ? 'Copiado'
                        : copyStatus === 'fallback'
                          ? 'Selecione e copie'
                          : 'Copiar e-mail'}
                    </button>
                  </div>
                </div>
              ) : null}
              <a className="btn" href={waUrl} target="_blank" rel="noopener noreferrer">
                Cadastrar interesse pelo WhatsApp
              </a>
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
          </section>
          <section className="pv-sec">
            <div className="wrap">
              <div className="aviso">
                <b>Aviso importante</b>
                <p>{f?.aviso || ''}</p>
                <p className="u">
                  Material exclusivo para treinamento de corretores. Proibida a divulgação ao
                  público.{f?.coordenacao ? ` ${f.coordenacao}.` : ''}
                </p>
              </div>
              {related.length > 0 ? (
                <div className="rel-w">
                  <span className="eyebrow">Na mesma região</span>
                  <div className="pv-rel">
                    {related.map((relItem) => (
                      <ProductCard key={relItem.slug} item={relItem} />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="pv-ref">
            <div className="wrap">
              <span className="eyebrow">{ref ? ref.rotulo || 'Valor de referência' : 'Valor'}</span>
              <div className="v">{ref ? ref.texto : 'Sob consulta'}</div>
              <p>
                {ref
                  ? 'Valor de referência, só para situar a faixa do cliente. Não é oferta, não é atualizado automaticamente e pode mudar sem aviso. Confirme valores e condições vigentes com a coordenação comercial antes de passar ao cliente.'
                  : 'Os valores vigentes deste empreendimento são passados pela coordenação comercial, com as unidades disponíveis e as condições de pagamento.'}
              </p>
              <a className="btn" href={waUrl} target="_blank" rel="noopener noreferrer">
                Falar com a coordenação
              </a>
              {ref?.fonte ? <div className="base">Base: {ref.fonte}</div> : null}
            </div>
          </section>
          <section className="pv-sec">
            <div className="wrap">
              <div className="pv-book">
                <div>
                  <h3>Book do empreendimento</h3>
                  <p>
                    {item.urls.length > 0
                      ? 'Material completo da construtora: memorial, implantação e imagens.'
                      : 'O material deste empreendimento ainda não foi liberado pela construtora.'}
                  </p>
                </div>
                {item.urls.length > 0 ? (
                  <div className="bk">
                    {item.urls.map((url, idx) => (
                      <a
                        key={url}
                        className="btn d"
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.urls.length > 1 ? `Book ${idx + 1}` : 'Abrir book'}
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="nobook">Material em breve</span>
                )}
              </div>
              {related.length > 0 ? (
                <div className="rel-w">
                  <span className="eyebrow">Na mesma região</span>
                  <div className="pv-rel">
                    {related.map((relItem) => (
                      <ProductCard key={relItem.slug} item={relItem} />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
