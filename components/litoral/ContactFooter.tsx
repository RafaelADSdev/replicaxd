import { BRAND_DIR, buildWhatsAppUrl } from '@/lib/litoral/catalog';

export function ContactFooter() {
  const waUrl = buildWhatsAppUrl();

  return (
    <>
      <section className="contact" id="contato">
        <div className="wrap">
          <div className="logos">
            <img src={`${BRAND_DIR}logo-light.png`} alt="Stüpp por Nogueira" />
            <i />
            <img src={`${BRAND_DIR}nogueira-light.png`} alt="Nogueira Venda de Imóveis" />
          </div>
          <h2>Fale com a coordenação comercial</h2>
          <p>
            Precisa da tabela atualizada, das unidades disponíveis ou das condições para o seu
            cliente? Chame a coordenação pelo WhatsApp.
          </p>
          <a className="btn" href={waUrl} target="_blank" rel="noopener noreferrer">
            Chamar a coordenação
          </a>
          <div className="tel">(81) 99528-5249</div>
          <div className="foot">
            <span>
              Valores, metragens, prazos e imagens são de referência e vêm do material de divulgação
              das construtoras. Confirme tudo com a coordenação comercial antes de passar ao
              cliente.
            </span>
            <div>
              Stüpp por Nogueira · CRECI 12884-J
              <br />
              Nogueira Venda de Imóveis · CRECI 11353-J
            </div>
          </div>
        </div>
      </section>
      <div className="float">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp (81) 99528-5249"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1 1 21 11.5Z" />
          </svg>
        </a>
      </div>
    </>
  );
}
