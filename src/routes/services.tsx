import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Palette, Code2, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { useLang } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "خدماتنا — spyls" },
      { name: "description", content: "تصميم سوشيال ميديا وبرمجة المواقع باحترافية عالية." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <Services />
    </SiteLayout>
  ),
});

function Services() {
  const { t } = useLang();
  const services = [
    { icon: Palette, ...t.services.social },
    { icon: Code2, ...t.services.web },
  ];
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-sm text-[var(--brand-cyan)] mb-3">SERVICES</p>
          <h1 className="text-5xl sm:text-7xl font-light tracking-tight">{t.services.title}</h1>
          <p className="mt-4 text-muted-foreground">{t.services.subtitle}</p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative glass rounded-3xl p-10 overflow-hidden">
              <div className="absolute -top-20 -end-20 h-60 w-60 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
              <s.icon className="h-14 w-14 text-[var(--brand-cyan)] mb-6" strokeWidth={1.2} />
              <h2 className="text-3xl font-light mb-4">{s.title}</h2>
              <p className="text-muted-foreground mb-6">{s.desc}</p>
              <ul className="space-y-3">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-gradient-brand grid place-items-center">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
