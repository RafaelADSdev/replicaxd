import { LitoralPortfolio } from '@/components/litoral/LitoralPortfolio';
import { getCatalog } from '@/lib/litoral/catalog';

export default function HomePage() {
  const imoveis = getCatalog();
  return <LitoralPortfolio imoveis={imoveis} />;
}
