import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  MessagesSquare,
  BarChart3,
  Settings,
  Search,
  Bell,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { SiteLayout } from "@/components/site/Layout";
import { useLang } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "لوحة التحكم — spyls" },
      { name: "description", content: "لوحة تحكم spyls لمتابعة المشاريع والعملاء وأداء الوكالة." },
      { property: "og:title", content: "Dashboard — spyls" },
      { property: "og:description", content: "Track projects, clients and agency performance." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <DashboardPage />
    </SiteLayout>
  ),
});

function DashboardPage() {
  const { t, lang, dir } = useLang();
  const d = t.dashboard;

  const chartData = [
    { m: lang === "ar" ? "ينا" : "Jan", social: 32, web: 18 },
    { m: lang === "ar" ? "فبر" : "Feb", social: 45, web: 22 },
    { m: lang === "ar" ? "مار" : "Mar", social: 38, web: 28 },
    { m: lang === "ar" ? "أبر" : "Apr", social: 52, web: 35 },
    { m: lang === "ar" ? "ماي" : "May", social: 61, web: 42 },
    { m: lang === "ar" ? "يون" : "Jun", social: 58, web: 48 },
    { m: lang === "ar" ? "يول" : "Jul", social: 74, web: 55 },
  ];

  const mix = [
    { name: d.mixSocial, value: 55, color: "#3FC7E8" },
    { name: d.mixWeb, value: 30, color: "#2563EB" },
    { name: d.mixMotion, value: 15, color: "#A855F7" },
  ];

  const stats = [
    { label: d.stats.revenue, value: "$48.2K", delta: "+12.4%", up: true, icon: DollarSign },
    { label: d.stats.projects, value: "23", delta: "+4", up: true, icon: FolderKanban },
    { label: d.stats.clients, value: "12", delta: "+3", up: true, icon: Users },
    { label: d.stats.engagement, value: "8.7%", delta: "-0.6%", up: false, icon: Heart },
  ];

  const projects = [
    { name: "Nova Cosmetics", client: "Nova Inc.", type: d.mixSocial, status: "progress", progress: 72 },
    { name: "Finora Landing", client: "Finora", type: d.mixWeb, status: "review", progress: 90 },
    { name: "Zest Campaign", client: "Zest Studio", type: d.mixSocial, status: "done", progress: 100 },
    { name: "Loop Web App", client: "Loop Tech", type: d.mixWeb, status: "progress", progress: 45 },
    { name: "Aura Reels", client: "Aura", type: d.mixMotion, status: "pending", progress: 10 },
  ] as const;

  const messages = [
    { name: "Mohamed A.", text: lang === "ar" ? "محتاج عرض سعر لباقة بوستات شهرية" : "Need a quote for monthly posts", time: "2m" },
    { name: "Sara K.", text: lang === "ar" ? "ممكن نعدّل ألوان البراند؟" : "Can we tweak brand colors?", time: "1h" },
    { name: "Ahmed Z.", text: lang === "ar" ? "الموقع جاهز للمراجعة" : "Site is ready for review", time: "3h" },
    { name: "Layla M.", text: lang === "ar" ? "شكراً، النتيجة رائعة!" : "Thanks, the result is amazing!", time: "1d" },
  ];

  const sideItems = [
    { icon: LayoutDashboard, label: d.sidebar.overview, active: true },
    { icon: FolderKanban, label: d.sidebar.projects },
    { icon: Users, label: d.sidebar.clients },
    { icon: MessagesSquare, label: d.sidebar.messages },
    { icon: BarChart3, label: d.sidebar.analytics },
    { icon: Settings, label: d.sidebar.settings },
  ];

  const statusStyles: Record<string, string> = {
    done: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    progress: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    review: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    pending: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8"
      >
        <div>
          <p className="text-sm text-muted-foreground">{d.welcome}, spyls 👋</p>
          <h1 className="text-3xl sm:text-4xl font-bold mt-1 bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
            {d.title}
          </h1>
          <p className="text-muted-foreground mt-1">{d.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={d.search}
              className="glass rounded-full ps-9 pe-4 py-2.5 text-sm w-64 outline-none focus:ring-2 ring-primary/40"
            />
          </div>
          <button className="glass rounded-full p-2.5 relative hover:bg-white/10 transition">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 end-1.5 h-2 w-2 rounded-full bg-gradient-brand" />
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block col-span-3 xl:col-span-2">
          <div className="glass rounded-2xl p-3 sticky top-28">
            <nav className="flex flex-col gap-1">
              {sideItems.map((it, i) => (
                <button
                  key={i}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    it.active
                      ? "bg-gradient-brand text-primary-foreground shadow-brand-glow"
                      : "text-muted-foreground hover:bg-white/10 hover:text-foreground"
                  }`}
                >
                  <it.icon className="h-4 w-4" />
                  <span>{it.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main */}
        <div className="col-span-12 lg:col-span-9 xl:col-span-10 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-5 relative overflow-hidden group"
              >
                <div className="absolute -top-10 -end-10 h-32 w-32 rounded-full bg-gradient-brand opacity-10 blur-2xl group-hover:opacity-25 transition" />
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-gradient-brand/20 flex items-center justify-center">
                    <s.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span
                    className={`text-xs inline-flex items-center gap-1 px-2 py-1 rounded-full ${
                      s.up ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"
                    }`}
                  >
                    {s.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {s.delta}
                  </span>
                </div>
                <p className="mt-4 text-2xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-5 xl:col-span-2"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">{d.chartTitle}</h3>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#3FC7E8]" /> {d.chartSocial}</span>
                  <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#2563EB]" /> {d.chartWeb}</span>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ left: -16, right: 8, top: 8 }}>
                    <defs>
                      <linearGradient id="gSocial" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3FC7E8" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="#3FC7E8" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gWeb" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="m" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} reversed={dir === "rtl"} />
                    <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} orientation={dir === "rtl" ? "right" : "left"} />
                    <Tooltip
                      contentStyle={{ background: "rgba(15,15,25,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }}
                      labelStyle={{ color: "#fff" }}
                    />
                    <Area type="monotone" dataKey="social" stroke="#3FC7E8" strokeWidth={2} fill="url(#gSocial)" />
                    <Area type="monotone" dataKey="web" stroke="#2563EB" strokeWidth={2} fill="url(#gWeb)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="glass rounded-2xl p-5"
            >
              <h3 className="font-semibold mb-4">{d.mixTitle}</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={mix} dataKey="value" innerRadius={45} outerRadius={75} paddingAngle={4} stroke="none">
                      {mix.map((m) => (
                        <Cell key={m.name} fill={m.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: "rgba(15,15,25,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {mix.map((m) => (
                  <div key={m.name} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <i className="h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />
                      {m.name}
                    </span>
                    <span className="text-muted-foreground">{m.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Projects + Messages */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-5 xl:col-span-2"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">{d.projectsTitle}</h3>
                <button className="text-xs text-primary inline-flex items-center gap-1 hover:opacity-80">
                  {d.viewAll} <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-xs text-muted-foreground border-b border-white/5">
                      <th className="text-start font-medium py-2">{d.cols.project}</th>
                      <th className="text-start font-medium py-2">{d.cols.client}</th>
                      <th className="text-start font-medium py-2 hidden sm:table-cell">{d.cols.type}</th>
                      <th className="text-start font-medium py-2">{d.cols.status}</th>
                      <th className="text-start font-medium py-2 hidden md:table-cell">{d.cols.progress}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((p) => (
                      <tr key={p.name} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                        <td className="py-3 font-medium">{p.name}</td>
                        <td className="py-3 text-muted-foreground">{p.client}</td>
                        <td className="py-3 hidden sm:table-cell text-muted-foreground">{p.type}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs border ${statusStyles[p.status]}`}>
                            {d.status[p.status as keyof typeof d.status]}
                          </span>
                        </td>
                        <td className="py-3 hidden md:table-cell">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-24 rounded-full bg-white/10 overflow-hidden">
                              <div className="h-full bg-gradient-brand" style={{ width: `${p.progress}%` }} />
                            </div>
                            <span className="text-xs text-muted-foreground w-8">{p.progress}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">{d.messagesTitle}</h3>
                <button className="text-xs text-primary inline-flex items-center gap-1 hover:opacity-80">
                  {d.viewAll} <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <ul className="space-y-3">
                {messages.map((m) => (
                  <li key={m.name} className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/[0.04] transition">
                    <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-brand flex items-center justify-center text-xs font-semibold text-primary-foreground">
                      {m.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium truncate">{m.name}</p>
                        <span className="text-xs text-muted-foreground shrink-0">{m.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{m.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
