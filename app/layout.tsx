import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Evolveacademy - Plataforma de Cursos da EvolveTech Solutions",
    template: "%s | Evolveacademy",
  },
  description:
    "Cursos online práticos da EvolveTech Solutions: Marketing, Web Design e Desenvolvimento Full-Stack, do Zero ao Avançado.",
  openGraph: {
    siteName: "Evolveacademy",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-base focus:shadow-lg"
        >
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
