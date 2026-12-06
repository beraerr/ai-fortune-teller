import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Wróżka Helena - Profesjonalne Wróżby Online, Tarot i Numerologia",
  description: "Poznaj odpowiedzi na nurtujące Cię pytania. Profesjonalne wróżby online, czytanie kart Tarota i interpretacje numerologiczne od doświadczonej wróżki.",
  keywords: "wróżby, tarot, numerologia, wróżka, przepowiednie, miłość, przyszłość",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body suppressHydrationWarning className="antialiased font-lato">
        <LanguageProvider>
          <ClientBody>{children}</ClientBody>
          <ScrollReveal />
        </LanguageProvider>
      </body>
    </html>
  );
}
