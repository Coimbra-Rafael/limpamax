import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LimpaMax — Serviços de Limpeza Profissional",
  description:
    "Faxina residencial, a domicílio e para Airbnb com equipe treinada, produtos premium e pontualidade garantida.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
