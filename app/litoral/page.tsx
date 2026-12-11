import { LitoralPortfolio } from '@/components/litoral/LitoralPortfolio';
import { getCatalog } from '@/lib/litoral/catalog';

export default function LitoralPage() {
  const imoveis = getCatalog();
  return <LitoralPortfolio imoveis={imoveis} />;
}
