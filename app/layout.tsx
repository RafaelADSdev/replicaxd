import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import type { ReactNode } from 'react';
import '@/app/globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#e4141a',
};

export const metadata: Metadata = {
  title: 'Portfólio Litoral | Jairo Rocha Imóveis',
  description:
    'Portfólio completo de empreendimentos no litoral de Pernambuco e Alagoas — Jairo Rocha Imóveis · Há 40 anos, conectando pessoas a novos começos.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
