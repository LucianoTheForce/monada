import type { Metadata } from "next";
import { Bebas_Neue } from 'next/font/google';
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bebas-neue',
});

export const metadata: Metadata = {
  title: "Apresentação Templo",
  description: "Apresentação vertical com vídeos",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-oid="xk0w5-1" className={bebasNeue.variable}>
      <body className="" data-oid="n1lhqsu">
        {children}
      </body>
    </html>
  );
}
