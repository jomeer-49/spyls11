import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { useLang } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن — spyls" },
      { name: "description", content: "تعرف على spyls — وكالة إبداعية متخصصة في تصميم السوشيال ميديا وبرمجة المواقع." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <About />
    </SiteLayout>
  ),
});

function About() {
  const { t } = useLang();
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-sm text-[var(--brand-cyan)] mb-3">ABOUT</p>
          <h1 className="text-5xl sm:text-7xl font-light tracking-tight">{t.about.title}</h1>
          <p className="mt-4 text-muted-foreground">{t.about.subtitle}</p>
        </motion.div>

        <div className="prose prose-invert max-w-3xl mx-auto text-center space-y-6">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-lg leading-relaxed text-muted-foreground">{t.about.p1}</motion.p>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-lg leading-relaxed text-muted-foreground">{t.about.p2}</motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {[
            { icon: Target, t: t.about.missionT, d: t.about.missionD },
            { icon: Eye, t: t.about.visionT, d: t.about.visionD },
          ].map((it, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass rounded-3xl p-8">
              <it.icon className="h-10 w-10 text-[var(--brand-cyan)] mb-4" strokeWidth={1.2} />
              <h3 className="text-2xl font-light mb-3">{it.t}</h3>
              <p className="text-muted-foreground">{it.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
