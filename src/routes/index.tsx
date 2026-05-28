import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star, Play, Send, Zap, Instagram, MessageCircle, Palette, Code2, Rocket, Heart } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Portfolio3D } from "@/components/site/Portfolio3D";
import { useLang } from "@/i18n/LanguageContext";
import { WHATSAPP_URL, INSTAGRAM_URL } from "@/components/site/Footer";
import heroImg from "@/assets/hero-figure.jpg";
import logo from "@/assets/spyls-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "spyls — تصميم سوشيال ميديا وبرمجة مواقع" },
      { name: "description", content: "وكالة spyls الإبداعية: تصميم بوستات السوشيال ميديا وبرمجة المواقع الاحترافية." },
      { property: "og:title", content: "spyls — Creative Digital Agency" },
      { property: "og:description", content: "Social media design & professional web development." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <Hero />
      <Services />
      <Portfolio3D compact />
      <WhySection />
      <CTASection />
    </SiteLayout>
  ),
});

function Hero() {
  const { t } = useLang();
  return (
    <section className="relative min-h-[90vh] flex items-center px-6">
      <div className="mx-auto max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Sparkles className="h-4 w-4 text-[var(--brand-cyan)]" />
            {t.hero.tag}
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="block"
            >
              {t.hero.titleA}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="block text-gradient-brand italic font-extralight"
            >
              {t.hero.titleB}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="block"
            >
              {t.hero.titleC}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed"
          >
            {t.hero.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-brand text-primary-foreground font-medium shadow-brand-glow hover:scale-105 transition"
            >
              {t.hero.cta}
              <ArrowRight className="h-4 w-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass hover:bg-white/10 transition"
            >
              {t.hero.ctaSecondary}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-14 flex items-center gap-8"
          >
            <div>
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[var(--brand-cyan)] text-[var(--brand-cyan)]" />
                ))}
              </div>
              <div className="text-2xl font-light">{t.hero.stat1}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.hero.stat1Label}</div>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div>
              <Heart className="h-4 w-4 text-[var(--brand-cyan)] mb-1" />
              <div className="text-2xl font-light">{t.hero.stat2}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.hero.stat2Label}</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          <div className="relative max-w-md mx-auto animate-float">
            <div className="absolute -inset-8 bg-gradient-brand opacity-20 blur-3xl rounded-full" />
            <div className="relative glass rounded-[2rem] overflow-hidden shadow-card aspect-[3/4]">
              <div className="absolute top-0 inset-x-0 h-1 flex gap-1 p-3 z-20">
                <div className="flex-1 h-1 bg-white/40 rounded-full" />
                <div className="flex-1 h-1 bg-white/20 rounded-full" />
                <div className="flex-1 h-1 bg-white/20 rounded-full" />
              </div>
              <div className="absolute top-6 inset-x-0 flex items-center justify-between px-4 z-20">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-brand grid place-items-center">
                    <img src={logo} alt="" className="h-5 w-5 object-contain" />
                  </div>
                  <span className="text-sm font-medium">spyls</span>
                </div>
                <div className="text-xs text-muted-foreground">•••</div>
              </div>
              <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-background via-background/60 to-transparent">
                <h3 className="text-2xl font-semibold">{t.hero.cardTitle}</h3>
                <p className="text-xl italic text-gradient-brand">{t.hero.cardSub}</p>
                <div className="mt-4 flex items-center gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-background text-sm font-medium">
                    <Play className="h-3 w-3 fill-current" />
                    {t.hero.cardAction}
                  </button>
                  <button className="h-9 w-9 rounded-full bg-white/10 grid place-items-center"><Send className="h-3.5 w-3.5" /></button>
                  <button className="h-9 w-9 rounded-full bg-white/10 grid place-items-center"><Zap className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  const { t } = useLang();
  const services = [
    { icon: Palette, ...t.services.social, color: "from-[var(--brand-cyan)] to-cyan-400" },
    { icon: Code2, ...t.services.web, color: "from-[var(--brand-blue)] to-blue-400" },
  ];
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[var(--brand-cyan)] mb-3">SERVICES</p>
          <h2 className="text-4xl sm:text-6xl font-light tracking-tight">{t.services.title}</h2>
          <p className="mt-3 text-muted-foreground">{t.services.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative glass rounded-3xl p-8 sm:p-10 overflow-hidden"
            >
              <div className={`absolute -top-20 -end-20 h-60 w-60 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-3xl group-hover:opacity-40 transition`} />
              <s.icon className="h-12 w-12 text-[var(--brand-cyan)] mb-6" strokeWidth={1.2} />
              <h3 className="text-3xl font-light mb-3">{s.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{s.desc}</p>
              <ul className="grid grid-cols-2 gap-3">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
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

function WhySection() {
  const { t } = useLang();
  const icons = [Sparkles, Rocket, Heart, Star];
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[var(--brand-cyan)] mb-3">WHY US</p>
          <h2 className="text-4xl sm:text-6xl font-light tracking-tight">{t.why.title}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.why.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:bg-white/[0.04] transition"
              >
                <Icon className="h-8 w-8 text-[var(--brand-cyan)] mb-4" strokeWidth={1.2} />
                <h3 className="font-medium mb-2">{item.t}</h3>
                <p className="text-sm text-muted-foreground">{item.d}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { t } = useLang();
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative glass rounded-3xl p-10 sm:p-16 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-brand opacity-10" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-60 w-60 rounded-full bg-gradient-brand opacity-30 blur-3xl" />
          <div className="relative">
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight">{t.contact.title}</h2>
            <p className="mt-4 text-muted-foreground">{t.contact.subtitle}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-brand text-primary-foreground font-medium shadow-brand-glow hover:scale-105 transition">
                <MessageCircle className="h-4 w-4" /> {t.contact.whatsapp}
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass hover:bg-white/10 transition">
                <Instagram className="h-4 w-4" /> {t.contact.instagram}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
