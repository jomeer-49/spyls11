import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle, Mail } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import logo from "@/assets/spyls-logo.png";

export const WHATSAPP_URL = "https://wa.me/201211323523";
export const INSTAGRAM_URL = "https://www.instagram.com/spyls_1";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[var(--brand-cyan)] to-transparent opacity-50" />
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-3">
        <div>
          <img src={logo} alt="spyls" className="h-10 w-auto mb-4" />
          <p className="text-sm text-muted-foreground max-w-xs">{t.footer.tagline}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-4">{t.footer.quickLinks}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">{t.nav.about}</Link></li>
            <li><Link to="/services" className="hover:text-foreground">{t.nav.services}</Link></li>
            <li><Link to="/portfolio" className="hover:text-foreground">{t.nav.portfolio}</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">{t.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-4">{t.footer.contact}</h4>
          <div className="flex gap-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="h-10 w-10 grid place-items-center rounded-full glass hover:bg-white/10 transition" aria-label="WhatsApp">
              <MessageCircle className="h-4 w-4" />
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="h-10 w-10 grid place-items-center rounded-full glass hover:bg-white/10 transition" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="mailto:hello@spyls.com" className="h-10 w-10 grid place-items-center rounded-full glass hover:bg-white/10 transition" aria-label="Email">
              <Mail className="h-4 w-4" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-4">01211323523</p>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} spyls — {t.footer.rights}
      </div>
    </footer>
  );
}
