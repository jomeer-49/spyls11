import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";
import { BackgroundFX } from "./BackgroundFX";
import { LanguageProvider, useLang } from "@/i18n/LanguageContext";

function Inner({ children }: { children: ReactNode }) {
  const { dir } = useLang();
  return (
    <div dir={dir} className="min-h-screen relative">
      <BackgroundFX />
      <Header />
      <main className="pt-24">{children}</main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <Inner>{children}</Inner>
    </LanguageProvider>
  );
}
