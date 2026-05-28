import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import s1 from "@/assets/work-social-1.jpg";
import s2 from "@/assets/work-social-2.jpg";
import s3 from "@/assets/work-social-3.jpg";
import w1 from "@/assets/work-web-1.jpg";
import w2 from "@/assets/work-web-2.jpg";
import w3 from "@/assets/work-web-3.jpg";

type Item = { id: string; title: string; cat: "social" | "web"; img: string };

const ITEMS: Item[] = [
  { id: "s1", title: "Neon Brand Post", cat: "social", img: s1 },
  { id: "w1", title: "SaaS Landing", cat: "web", img: w1 },
  { id: "s2", title: "Luxury Identity", cat: "social", img: s2 },
  { id: "w2", title: "E-commerce", cat: "web", img: w2 },
  { id: "s3", title: "Arabic Typography", cat: "social", img: s3 },
  { id: "w3", title: "Agency Site", cat: "web", img: w3 },
];

export function Portfolio3D({ compact = false }: { compact?: boolean }) {
  const { t, dir } = useLang();
  const [filter, setFilter] = useState<"all" | "social" | "web">("all");
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<Item | null>(null);

  const items = filter === "all" ? ITEMS : ITEMS.filter((i) => i.cat === filter);
  const visible = items.length;

  const next = () => setActive((p) => (p + 1) % visible);
  const prev = () => setActive((p) => (p - 1 + visible) % visible);

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 text-center mb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-medium text-[var(--brand-cyan)] mb-3"
        >
          PORTFOLIO
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-6xl font-light tracking-tight"
        >
          {t.portfolio.title}
        </motion.h2>
        <p className="mt-3 text-muted-foreground">{t.portfolio.subtitle}</p>

        {!compact && (
          <div className="mt-8 inline-flex glass rounded-full p-1">
            {(["all", "social", "web"] as const).map((f) => (
              <button
                key={f}
                onClick={() => {
                  setFilter(f);
                  setActive(0);
                }}
                className={`px-5 py-2 rounded-full text-sm transition ${
                  filter === f ? "bg-gradient-brand text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f === "all" ? t.portfolio.all : f === "social" ? t.portfolio.socialTab : t.portfolio.webTab}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative perspective-1000 h-[520px] sm:h-[600px] flex items-center justify-center">
        <div className="relative w-full max-w-5xl h-full preserve-3d">
          {items.map((it, i) => {
            const offset = i - active;
            const isActive = offset === 0;
            const abs = Math.abs(offset);
            return (
              <motion.div
                key={it.id}
                className="absolute top-1/2 left-1/2 w-[280px] sm:w-[380px] h-[380px] sm:h-[480px] cursor-pointer"
                style={{ x: "-50%", y: "-50%" }}
                animate={{
                  x: `calc(-50% + ${offset * (dir === "rtl" ? -180 : 180)}px)`,
                  rotateY: offset * (dir === "rtl" ? 25 : -25),
                  scale: isActive ? 1 : 0.8,
                  zIndex: 10 - abs,
                  opacity: abs > 2 ? 0 : 1 - abs * 0.25,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                onClick={() => (isActive ? setLightbox(it) : setActive(i))}
              >
                <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-card group">
                  <img src={it.img} alt={it.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  {isActive && (
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="inline-block text-xs px-3 py-1 rounded-full bg-white/10 backdrop-blur mb-2">
                        {it.cat === "social" ? t.portfolio.socialTab : t.portfolio.webTab}
                      </span>
                      <h3 className="text-2xl font-semibold">{it.title}</h3>
                    </div>
                  )}
                  <div className="absolute inset-0 ring-1 ring-white/10 rounded-3xl" />
                </div>
              </motion.div>
            );
          })}
        </div>

        <button
          onClick={prev}
          className="absolute start-4 sm:start-12 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full glass grid place-items-center hover:bg-white/10 z-20"
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <button
          onClick={next}
          className="absolute end-4 sm:end-12 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full glass grid place-items-center hover:bg-white/10 z-20"
          aria-label="Next"
        >
          <ChevronRight className="h-5 w-5 rtl:rotate-180" />
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-8 bg-gradient-brand" : "w-1.5 bg-white/20"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xl grid place-items-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-12 end-0 h-10 w-10 rounded-full glass grid place-items-center"
              >
                <X className="h-5 w-5" />
              </button>
              <img src={lightbox.img} alt={lightbox.title} className="w-full rounded-2xl" />
              <h3 className="mt-4 text-2xl font-semibold">{lightbox.title}</h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
