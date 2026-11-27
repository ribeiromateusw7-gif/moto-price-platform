import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moto Preço | Encontre peças para sua moto",
  description: "A base da plataforma de busca e comparação de peças para motocicletas.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
