import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MessageCircle, Instagram, Send } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { useLang } from "@/i18n/LanguageContext";
import { WHATSAPP_URL, INSTAGRAM_URL } from "@/components/site/Footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — spyls" },
      { name: "description", content: "تواصل مع فريق spyls عبر واتساب أو إنستجرام." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <Contact />
    </SiteLayout>
  ),
});

function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-sm text-[var(--brand-cyan)] mb-3">CONTACT</p>
          <h1 className="text-5xl sm:text-7xl font-light tracking-tight">{t.contact.title}</h1>
          <p className="mt-4 text-muted-foreground">{t.contact.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-3xl p-8 space-y-4"
          >
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">{t.contact.form.name}</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--brand-cyan)] transition"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">{t.contact.form.email}</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--brand-cyan)] transition"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">{t.contact.form.message}</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--brand-cyan)] transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-brand text-primary-foreground font-medium shadow-brand-glow hover:scale-[1.02] transition"
            >
              <Send className="h-4 w-4" />
              {t.contact.form.send}
            </button>
          </motion.form>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="block glass rounded-3xl p-8 hover:bg-white/[0.04] transition group">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-brand grid place-items-center">
                  <MessageCircle className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">{t.contact.whatsapp}</div>
                  <div className="text-xl font-medium">01211323523</div>
                </div>
              </div>
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="block glass rounded-3xl p-8 hover:bg-white/[0.04] transition">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-brand grid place-items-center">
                  <Instagram className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">{t.contact.instagram}</div>
                  <div className="text-xl font-medium">@spyls_1</div>
                </div>
              </div>
            </a>
            <div className="glass rounded-3xl p-8">
              <p className="text-sm text-muted-foreground leading-relaxed">
                نعمل من الأحد إلى الخميس، ونرد على رسائلك خلال ساعات قليلة. لا تتردد بالتواصل لأي استفسار.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
