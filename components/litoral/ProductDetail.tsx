'use client';

import { useRef, useState } from 'react';
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  ChatBubbleIcon,
  ExpandIcon,
  MapPinIcon,
} from '@/components/litoral/BrandIcons';
import {
  ProductMediaSections,
  type LightboxPayload,
} from '@/components/litoral/ProductMediaSections';
import {
  BRAND_CRECI,
  BRAND_DIR,
  BRAND_NAME,
  POLOS,
  buildWhatsAppUrl,
} from '@/lib/litoral/catalog';
import type { Produto } from '@/lib/litoral/types';

interface ProductDetailProps {
  item: Produto;
  allProdutos: Produto[];
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ProductDetail({ item, allProdutos, onOpenLightbox }: ProductDetailProps) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const mailSpanRef = useRef<HTMLSpanElement | null>(null);

  const f = item.facts;
  const ref = f?.ref?.texto ? f.ref : null;
  const cad = item.cadastro;
  const hasPhotos = item.photos.length > 0;
  const mainPhoto = hasPhotos ? item.photos[heroIdx] || item.photos[0] : '';
  const sidePhoto = item.photos.length > 1 ? item.photos[(heroIdx + 1) % item.photos.length] : '';

  const waMessage = cad
    ? `Olá! Vim pelo Portfólio Litoral da ${BRAND_NAME} e quero cadastrar um interessado no ${item.n}.`
    : `Olá! Vim pelo Portfólio Litoral da ${BRAND_NAME} e preciso da tabela e das condições do ${item.n}.`;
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

  const openPhotoLightbox = (idx: number) => {
    if (!hasPhotos) return;
    onOpenLightbox({
      images: item.photos,
      index: idx,
      alt: item.n,
      captions: item.caps,
    });
  };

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
    document.getElementById('cadastro')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="prod" className={`detail-page${item.axis ? ' axis' : ''}`}>
      <div className="container">
        <nav className="breadcrumb" aria-label="Navegação estrutural">
          <a href="#">Início</a>
          <span aria-hidden="true">/</span>
          <a href="#busca">{POLOS[item.p]}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{item.n}</span>
        </nav>

        <div className="detail-title">
          <div>
            <h1>{item.n}</h1>
            <div className="detail-meta-row">
              <span className="loc-line">
                <MapPinIcon width={15} height={15} />
                {item.loc}
              </span>
              <span className="status-chip">{item.fl}</span>
              {cad ? <span className="status-chip">Cadastro interno</span> : null}
              {item.axis ? (
                <span className="status-chip status-chip--axis">
                  <img src={`${BRAND_DIR}axis-mark.png`} alt="" />
                  Produto Axis
                </span>
              ) : null}
            </div>
          </div>

          <a className="text-link" href="#busca">
            <ArrowLeftIcon width={15} height={15} />
            Todos os empreendimentos
          </a>
        </div>

        <div className={`detail-gallery${sidePhoto ? '' : ' single'}`}>
          <div className="detail-main-photo">
            {mainPhoto ? (
              <img src={mainPhoto} alt={`${item.n} — foto ${heroIdx + 1}`} />
            ) : (
              <div className="property-photo-empty" style={{ height: 400 }}>
                Imagens em breve pela construtora
              </div>
            )}
            {hasPhotos && !sidePhoto ? (
              <button
                type="button"
                className="btn gallery-open"
                onClick={() => openPhotoLightbox(heroIdx)}
              >
                <ExpandIcon width={15} height={15} />
                Ampliar fotografia
              </button>
            ) : null}
          </div>

          {sidePhoto ? (
            <div className="detail-side-image">
              <img src={sidePhoto} alt={`${item.n} — vista complementar`} />
              <button
                type="button"
                className="btn gallery-open"
                onClick={() => openPhotoLightbox(heroIdx)}
              >
                <ExpandIcon width={15} height={15} />
                Ampliar fotos ({item.photos.length})
              </button>
            </div>
          ) : null}
        </div>

        {item.photos.length > 1 ? (
          <div className="gallery-thumbnails" role="group" aria-label="Miniaturas das fotos">
            {item.photos.map((photo, idx) => (
              <button
                key={`${photo}-${idx}`}
                type="button"
                aria-label={`Selecionar foto ${idx + 1} de ${item.n}`}
                aria-pressed={idx === heroIdx}
                onClick={() => setHeroIdx(idx)}
              >
                <img src={photo} alt="" />
              </button>
            ))}
          </div>
        ) : null}

        <div className="detail-body">
          <div className="detail-main">
            {f?.numeros?.length ? (
              <div className="about-meta">
                {f.numeros.map(([num, label]) => (
                  <div key={`${num}-${label}`}>
                    <strong>{num}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="detail-facts">
              {factItems.map(([label, val]) => (
                <div key={label}>
                  <span>{label}</span>
                  <b>{val}</b>
                </div>
              ))}
            </div>

            {item.tags.length > 0 ? (
              <div className="detail-block">
                <h2>Diferenciais das unidades</h2>
                <div className="unit-tags-grid">
                  {item.tags.map((tag) => (
                    <div className="unit-tag-card" key={tag.t}>
                      <strong>{tag.t}</strong>
                      <p>{tag.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {diferenciais.length > 0 || item.obs || f?.resumo ? (
              <div className="detail-block">
                <h2>{f?.resumo || 'Sobre o empreendimento'}</h2>
                {item.obs ? <p className="detail-description detail-obs">{item.obs}</p> : null}
                {diferenciais.length > 0 ? (
                  <ul className="detail-list" style={{ marginTop: 20 }}>
                    {diferenciais.map((dif, idx) => (
                      <li key={`${idx}-${dif.slice(0, 24)}`}>{dif}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}

            {cad ? (
              <div className="detail-block" id="cadastro">
                <h2>Cadastro de interessados</h2>
                <p className="detail-description" style={{ marginBottom: 20 }}>
                  Empreendimento em fase de cadastro de interessados. Não há tabela, reserva nem
                  cobrança de valores antes do registro de incorporação.
                </p>

                {f?.cadastro ? (
                  <div className="cadastro-box">
                    <h3>Como cadastrar um interessado</h3>
                    <p>Envie os dados abaixo para o e-mail de cadastro:</p>
                    <ul>
                      {f.cadastro.docs.map((doc) => (
                        <li key={doc}>{doc}</li>
                      ))}
                    </ul>
                    <div className="cadastro-mail">
                      <span id="mailtxt" ref={mailSpanRef}>
                        {f.cadastro.email}
                      </span>
                      <button
                        type="button"
                        className="btn-outline"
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

                {item.axis ? (
                  <div
                    className="coast-axis"
                    style={{
                      marginTop: 18,
                      padding: '12px 16px',
                      borderRadius: 6,
                      background: 'var(--night)',
                      width: 'fit-content',
                    }}
                  >
                    <span>Coordenação comercial</span>
                    <img
                      src={`${BRAND_DIR}axis-logo-branca.svg`}
                      alt="Axis Inteligência Imobiliária"
                    />
                  </div>
                ) : null}

                <div className="aviso-box" style={{ marginTop: 20 }}>
                  <b>Aviso importante</b>
                  <p>{f?.aviso || ''}</p>
                  <p>
                    Material de apoio comercial.{f?.coordenacao ? ` ${f.coordenacao}.` : ''}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          <aside className="contact-card">
            <small>
              {cad ? 'Valores' : ref ? ref.rotulo || 'Valor de referência' : 'Condições'}
            </small>
            <strong>
              {cad ? 'Ainda não divulgados' : ref ? ref.texto : 'Sob consulta'}
            </strong>
            <p>
              {cad
                ? 'Empreendimento em pré-lançamento para cadastro de interessados.'
                : ref
                  ? 'Valor de referência sujeito a confirmação de unidades disponíveis e tabela vigente com a equipe.'
                  : 'Solicite a tabela vigente, espelho de disponibilidade e condições de pagamento.'}
            </p>

            <div className="contact-card-actions">
              <a className="btn" href={waUrl} target="_blank" rel="noopener noreferrer">
                {cad ? 'Cadastrar interesse' : 'Pedir tabela e condições'}
                <ArrowUpRightIcon width={16} height={16} />
              </a>

              {cad ? (
                <button type="button" className="btn-outline" onClick={scrollToCadastro}>
                  Como cadastrar
                </button>
              ) : item.urls.length > 0 ? (
                item.urls.map((url, idx) => (
                  <a
                    key={url}
                    className="btn-outline"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BookOpenIcon width={16} height={16} />
                    {item.urls.length > 1 ? `Abrir Book ${idx + 1}` : 'Abrir book completo'}
                  </a>
                ))
              ) : (
                <span className="nobook">Book em breve pela construtora</span>
              )}
            </div>

            {ref?.fonte ? <div className="contact-source">Base: {ref.fonte}</div> : null}

            <div className="contact-person">
              <span className="assistant-avatar" aria-hidden="true">
                <ChatBubbleIcon width={18} height={18} />
              </span>
              <span>
                Conte com a {BRAND_NAME}
                <small>
                  Há 40 anos no mercado · {BRAND_CRECI}
                </small>
              </span>
            </div>
          </aside>
        </div>

        <ProductMediaSections
          item={item}
          related={related}
          onOpenLightbox={onOpenLightbox}
        />
      </div>
    </div>
  );
}
