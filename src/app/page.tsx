import Image from "next/image";
import BotanicalCanvas from "@/components/BotanicalCanvas";
import Icon from "@/components/Icon";
import InquiryForm, { CopyEmailButton } from "@/components/InquiryForm";
import HeroMark from "@/components/HeroMark";
import MotionToggle from "@/components/MotionToggle";
import Tilt from "@/components/Tilt";
import YMark from "@/components/YMark";
import SiteHeader from "@/components/SiteHeader";
import WorksRow from "@/components/WorksRow";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  PORTFOLIO_URL,
} from "@/lib/site";

const MARQUEE = [
  "Web Development",
  "Mobile App Development",
  "Backend Engineering",
  "AI & Automation",
  "E-commerce Development",
  "Product Maintenance",
  "Design Systems",
  "MVP Development",
];

const HIGHLIGHTS = [
  { icon: "monitor", bg: "bg-amber-50 border-amber-200/60 text-amber-700", title: "Web, Mobile & Backend", sub: "Complete product engineering under one roof" },
  { icon: "sparkles", bg: "bg-emerald-50 border-emerald-200/60 text-emerald-800", title: "AI-assisted delivery", sub: "Modern tools for faster, reliable iteration" },
  { icon: "wrench", bg: "bg-stone-100 border-stone-200 text-stone-800", title: "Long-term maintenance", sub: "Monitoring, fixes and steady evolution" },
] as const;

const SERVICES = [
  {
    icon: "monitor",
    chip: "Responsive & Fast",
    title: "Web Development",
    desc: "Websites, web applications, SaaS platforms, dashboards, and interactive digital experiences — responsive, accessible, and fast.",
    img: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?q=80&w=1905&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hover: "group-hover:text-amber-700",
    iconBg: "bg-amber-50 border-amber-200/60 text-amber-700",
  },
  {
    icon: "smartphone",
    chip: "iOS & Android",
    title: "Mobile App Development",
    desc: "Cross-platform mobile applications for iOS and Android with strong product UX and maintainable architecture.",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&q=80&auto=format&fit=crop",
    hover: "group-hover:text-emerald-700",
    iconBg: "bg-emerald-50 border-emerald-200/60 text-emerald-700",
  },
  {
    icon: "network",
    chip: "Reliable at Scale",
    title: "Backend Engineering",
    desc: "APIs, databases, authentication, integrations, business logic, and scalable application infrastructure.",
    img: "https://images.unsplash.com/photo-1667984390538-3dea7a3fe33d?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hover: "group-hover:text-stone-900",
    iconBg: "bg-stone-100 border-stone-200 text-stone-800",
  },
  {
    icon: "sparkles",
    chip: "Practical AI",
    title: "AI & Automation",
    desc: "AI-powered product features, LLM integrations, intelligent workflows, and practical business automation.",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80&auto=format&fit=crop",
    hover: "group-hover:text-amber-700",
    iconBg: "bg-amber-50 border-amber-200/60 text-amber-700",
  },
  {
    icon: "cart",
    chip: "Stores that Sell",
    title: "E-commerce Development",
    desc: "Custom online stores, payments, product catalogs, order management, integrations, and commerce workflows.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=80&auto=format&fit=crop",
    hover: "group-hover:text-emerald-700",
    iconBg: "bg-emerald-50 border-emerald-200/60 text-emerald-700",
  },
  {
    icon: "wrench",
    chip: "Steady Evolution",
    title: "Product Maintenance",
    desc: "Ongoing improvements, bug fixes, performance optimization, monitoring, security updates, and feature development.",
    img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80&auto=format&fit=crop",
    hover: "group-hover:text-stone-900",
    iconBg: "bg-stone-100 border-stone-200 text-stone-800",
  },
  {
    icon: "layers",
    chip: "Consistent UI",
    title: "Design Systems",
    desc: "Reusable components, tokens, and interface guidelines that keep every screen consistent as the product grows.",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&q=80&auto=format&fit=crop",
    hover: "group-hover:text-amber-700",
    iconBg: "bg-amber-50 border-amber-200/60 text-amber-700",
  },
  {
    icon: "rocket",
    chip: "Validate Quickly",
    title: "MVP Development",
    desc: "Focused first versions that test the core idea with real users — scoped tightly, shipped quickly, built to extend.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop",
    hover: "group-hover:text-emerald-700",
    iconBg: "bg-emerald-50 border-emerald-200/60 text-emerald-700",
  },
] as const;

const STEPS = [
  { n: "1", icon: "search", title: "Discover", sub: "Understand & Define", subCls: "text-amber-700", desc: "We understand the business, users, goals, constraints, and product requirements before anything is designed.", numBg: "bg-amber-50 border-amber-200 text-amber-700", hoverBorder: "hover:border-amber-400", iconHover: "group-hover:text-amber-700", foot: "text-amber-700", footIcon: "arrow-right" },
  { n: "2", icon: "spline", title: "Design", sub: "Flows & Prototypes", subCls: "text-emerald-800", desc: "Clear user flows, visual direction, prototypes, and technical decisions you can react to early.", numBg: "bg-emerald-50 border-emerald-200 text-emerald-800", hoverBorder: "hover:border-emerald-500", iconHover: "group-hover:text-emerald-700", foot: "text-emerald-800", footIcon: "arrow-right" },
  { n: "3", icon: "code", title: "Build", sub: "Develop & Test", subCls: "text-stone-700", desc: "Production-ready frontend, backend, mobile, integrations, testing, and infrastructure — built clean.", numBg: "bg-stone-100 border-stone-200 text-stone-800", hoverBorder: "hover:border-stone-400", iconHover: "group-hover:text-stone-800", foot: "text-stone-700", footIcon: "arrow-right" },
  { n: "4", icon: "rocket", title: "Launch & Evolve", sub: "Deploy & Improve", subCls: "text-amber-700", desc: "We deploy, monitor, improve, and maintain the product — then keep developing it with you.", numBg: "bg-amber-50 border-amber-200 text-amber-700", hoverBorder: "hover:border-amber-400", iconHover: "group-hover:text-amber-700", foot: "text-amber-700", footIcon: "check-circle" },
] as const;

const VALUES = [
  { icon: "users", color: "text-amber-700", title: "Direct Collaboration", desc: "Clients work directly with the people building the product." },
  { icon: "languages", color: "text-emerald-800", title: "Clear Communication", desc: "Technical decisions, trade-offs, scope, and progress are explained clearly." },
  { icon: "calendar", color: "text-stone-800", title: "Transparent Milestones", desc: "Every project has visible milestones, priorities, and delivery expectations." },
  { icon: "heart", color: "text-amber-700", title: "Long-Term Support", desc: "Yerni can continue maintaining, improving, and evolving the product after launch." },
  { icon: "shield-check", color: "text-emerald-800", title: "Production-Minded Engineering", desc: "Built with performance, maintainability, security, testing, and future change in mind." },
] as const;

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FBF9F6] font-[Space_Grotesk,Plus_Jakarta_Sans,sans-serif] text-[15px] leading-6 text-[#0F1B33] antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0F1B33] focus:px-5 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <BotanicalCanvas />

      <MotionToggle />

      <SiteHeader />

      <main id="main" className="relative z-10 w-full pt-20">
        <div className="bg-atelier-mesh flex w-full flex-col">
          {/* HERO */}
          <div className="relative w-full overflow-hidden border-b border-stone-200/60">
            <div className="animate-glow pointer-events-none absolute left-1/2 top-12 -z-10 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-amber-100/40 blur-[140px]" />
            <div className="animate-glow pointer-events-none absolute right-12 top-48 -z-10 h-[420px] w-[420px] rounded-full bg-emerald-100/35 blur-[120px]" />
            <div className="pointer-events-none absolute left-8 top-72 -z-10 h-[400px] w-[400px] rounded-full bg-stone-200/50 blur-[130px]" />
            <section className="relative mx-auto flex max-w-7xl flex-col items-center px-5 pb-12 pt-12 text-center md:px-14 md:pb-16 md:pt-24">
              <div className="relative mb-6">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-200/50 via-emerald-200/40 to-amber-200/50 blur-2xl" />
                <HeroMark />
              </div>
              <div
                style={{ animationDelay: "0.18s" }}
                className="hero-in mb-4 inline-flex items-center gap-3 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-stone-800 shadow-sm"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-600" />
                <span>Yerni — Digital Product Studio</span>
              </div>
              <h1
                className="font-display mx-auto mb-4 max-w-4xl text-[36px] font-bold leading-[44px] tracking-tight md:text-[56px] md:leading-[64px]"
              >
                <span className="word-in text-[#1f6fd8]" style={{ animationDelay: "0.55s" }}>BUILD.</span>{" "}
                <span className="word-in text-[#12857d]" style={{ animationDelay: "0.75s" }}>LEARN.</span>{" "}
                <span className="word-in text-[#e8730c]" style={{ animationDelay: "0.95s" }}>RISE.</span>
              </h1>
              <p
                style={{ animationDelay: "0.28s" }}
                className="hero-in mx-auto mb-8 max-w-2xl text-[18px] leading-7 text-[#45506A]"
              >
                Yerni is a digital product studio building websites, mobile apps, backend systems, e-commerce platforms, and AI-powered products.
              </p>
              <div
                style={{ animationDelay: "0.36s" }}
                className="hero-in mb-12 flex flex-wrap items-center justify-center gap-4"
              >
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[#0F1B33] px-8 py-3 text-[14px] font-semibold text-white shadow-[0_6px_20px_rgba(15,27,51,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-[0_10px_30px_rgba(15,27,51,0.22)] active:translate-y-0 active:scale-[0.98]">
                  <span>Start a Project</span>
                  <Icon name="arrow-up-right" className="text-[18px]" />
                </a>
                <a href="#selected-works" className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-8 py-3 text-[14px] font-semibold text-[#0F1B33] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-300 hover:bg-stone-50 active:translate-y-0 active:scale-[0.98]">
                  <span>View Work</span>
                  <Icon name="arrow-down" className="text-[18px]" />
                </a>
              </div>
              <Stagger className="grid w-full max-w-4xl grid-cols-1 gap-4 pt-6 sm:grid-cols-3">
                {HIGHLIGHTS.map((m, idx) => (
                  <StaggerItem key={m.title} delay={idx * 0.08}>
                    <div className="flex items-center gap-4 rounded-xl border border-stone-200/80 bg-white p-6 text-left shadow-[0_4px_16px_rgba(15,27,51,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                      <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 hover:scale-110 ${m.bg}`}>
                        <Icon name={m.icon} className="text-2xl" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-display text-[17px] font-semibold leading-6 text-[#0F1B33]">
                          {m.title}
                        </span>
                        <span className="text-[13px] leading-5 text-[#45506A]">{m.sub}</span>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </section>
          </div>

          {/* MARQUEE */}
          <div className="overflow-hidden border-b border-stone-200/60 bg-white/60 py-4 backdrop-blur">
            <div className="animate-marquee flex w-max items-center gap-8 pr-8">
              {[...MARQUEE, ...MARQUEE].map((t, i) => (
                <span key={`${t}-${i}`} className="flex items-center gap-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-stone-600">
                  {t}
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-600/70" />
                </span>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <section id="services" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-12 md:px-14">
            <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex max-w-xl flex-col gap-1">
                <span className="text-[12px] font-semibold uppercase tracking-widest text-amber-700">Services</span>
                <h2 className="font-display text-[28px] font-semibold leading-9 tracking-tight text-[#0F1B33] md:text-[36px] md:leading-[44px]">
                  What we build
                </h2>
              </div>
              <p className="max-w-md text-[15px] text-[#45506A]">
                Yerni designs, builds, launches, and maintains digital products — from first prototype to long-term infrastructure.
              </p>
            </Reveal>
            <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SERVICES.map((c, idx) => (
                <StaggerItem key={c.title} delay={(idx % 2) * 0.1} variant={idx % 2 ? "right" : "left"}>
                <Tilt className="h-full" max={6}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-8 shadow-[0_4px_20px_rgba(15,27,51,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(15,27,51,0.07)]">
                  <div className="mb-6 flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${c.iconBg}`}>
                      <Icon name={c.icon} className="text-2xl" />
                    </div>
                    <span className="rounded-full border border-stone-200/70 bg-stone-100 px-3 py-1 text-[11px] font-semibold tracking-wide text-stone-700">{c.chip}</span>
                  </div>
                  <div className="mb-6">
                    <h3 className={`font-display mb-2 text-[24px] font-semibold leading-8 text-[#0F1B33] transition-colors ${c.hover}`}>{c.title}</h3>
                    <p className="text-[15px] text-[#45506A]">{c.desc}</p>
                  </div>
                  <div className="zoom-img relative flex h-52 w-full items-center justify-center overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
                    {c.img ? (
                      <>
                        <Image
                          alt={c.title}
                          src={c.img}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                      </>
                    ) : (
                      <svg className="h-full w-full p-6 text-stone-400 transition-colors duration-500 group-hover:text-amber-700" fill="none" viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">
                        <path className="opacity-60" d="M40 70C40 47.9 57.9 30 80 30C97.7 30 112.6 41.4 117.9 57.3C121.8 54.5 126.5 52.9 131.6 52.9C144.4 52.9 154.8 62.7 155.8 75.2C158.4 74.4 161.1 74 164 74C177.3 74 188 84.7 188 98C188 111.3 177.3 122 164 122H70C53.4 122 40 108.6 40 92V70Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <circle className="text-amber-600" cx="240" cy="50" r="24" stroke="currentColor" strokeDasharray="4 4" strokeWidth="2" />
                        <circle className="text-emerald-700" cx="270" cy="95" r="16" stroke="currentColor" strokeWidth="2" />
                        <path d="M188 90C205 90 220 70 240 65" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
                        <path d="M175 110C210 110 240 105 254 98" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
                      </svg>
                    )}
                  </div>
                </div>
                </Tilt>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* PHILOSOPHY */}
          <section id="philosophy" className="relative my-8 w-full scroll-mt-24 overflow-hidden border-y border-stone-200/90 bg-[#F5F2EC] py-24">
            <Reveal className="relative z-10 mx-auto max-w-5xl px-5 text-center md:px-14">
              <div className="mb-4 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-emerald-800">
                <Icon name="flower" className="text-[18px]" />
                <span>Our Philosophy</span>
              </div>
              <h2 className="font-display mb-6 text-[28px] font-bold tracking-tight text-[#0F1B33] md:text-[40px] md:leading-[48px]">
                &ldquo;Nature&rsquo;s discipline. Digital craft.&rdquo;
              </h2>
              <p className="mx-auto mb-10 max-w-2xl text-[18px] leading-7 text-[#45506A]">
                Human thinking first, engineering discipline always. We use modern technology — and AI as a tool, not a shortcut — to build systems that stay maintainable for years.
              </p>
              <div className="mx-auto mb-10 grid max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
                <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm">
                  <p className="font-display mb-2 text-[15px] font-bold uppercase tracking-wider text-amber-700">BUILD</p>
                  <p className="text-[14px] leading-6 text-[#45506A]">Strong foundations, clean architecture, reliability, security, and maintainability — the parts nobody sees, everybody feels.</p>
                </div>
                <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm">
                  <p className="font-display mb-2 text-[15px] font-bold uppercase tracking-wider text-emerald-800">LEARN</p>
                  <p className="text-[14px] leading-6 text-[#45506A]">Continuous improvement, modern tools, AI-assisted development, experimentation, and knowledge sharing — growth through learning.</p>
                </div>
                <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm">
                  <p className="font-display mb-2 text-[15px] font-bold uppercase tracking-wider text-stone-800">RISE</p>
                  <p className="text-[14px] leading-6 text-[#45506A]">Rapid iteration, shipping, and growth — momentum without the mess, delivering results that scale.</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-8 text-[14px] font-semibold text-stone-700">
                <div className="flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5"><span className="h-2.5 w-2.5 rounded-full bg-amber-600" /><span className="font-medium">Human Thinking</span></div>
                <div className="flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-700" /><span className="font-medium">Engineering Discipline</span></div>
                <div className="flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5"><span className="h-2.5 w-2.5 rounded-full bg-stone-900" /><span className="font-medium">Long-Term Reliability</span></div>
              </div>
            </Reveal>
          </section>

          {/* WORKS */}
          <WorksRow />

          {/* PROCESS */}
          <section id="process" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-12 md:px-14">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-[12px] font-semibold uppercase tracking-widest text-amber-700">Our Process</span>
              <h2 className="font-display mt-1 text-[28px] font-semibold leading-9 text-[#0F1B33] md:text-[36px] md:leading-[44px]">How we work</h2>
              <p className="mt-2 text-[15px] text-[#45506A]">Four clear stages from first conversation to a product that keeps improving after launch.</p>
            </Reveal>
            <div aria-hidden className="relative mb-5 hidden h-3 lg:block">
              <Reveal variant="line" className="process-line absolute inset-x-[12.5%] top-1/2 h-0.5 -translate-y-1/2" />
              <div className="absolute inset-0 grid grid-cols-4 gap-4">
                {STEPS.map((s, idx) => (
                  <Reveal key={s.n} variant="depth" delay={0.2 + idx * 0.3} className="mx-auto h-3 w-3">
                    <span className="block h-3 w-3 rounded-full border-2 border-white bg-[#1f6fd8] shadow" />
                  </Reveal>
                ))}
              </div>
            </div>
            <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, idx) => (
                <StaggerItem key={s.title} delay={idx * 0.15} variant="depth">
                <Tilt className="h-full" max={10}>
                <div className={`group flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${s.hoverBorder}`}>
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full border text-[20px] font-bold ${s.numBg}`}>{s.n}</span>
                      <Icon name={s.icon} className={`text-stone-400 transition-colors ${s.iconHover}`} />
                    </div>
                    <h3 className="font-display mb-1 text-[20px] font-semibold leading-7 text-[#0F1B33]">{s.title}</h3>
                    <p className={`mb-3 text-[14px] font-semibold ${s.subCls}`}>{s.sub}</p>
                    <p className="text-[13px] leading-5 text-[#45506A]">{s.desc}</p>
                  </div>
                  <div className={`flex items-center justify-end pt-4 ${s.foot}`}>
                    <Icon name={s.footIcon} className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
                </Tilt>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* PARTNERSHIP */}
          <section className="mx-auto w-full max-w-7xl px-5 py-12 md:px-14">
            <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-[#F5F2EC] p-8 md:p-16">
              <div className="mb-12 max-w-2xl">
                <span className="text-[12px] font-semibold uppercase tracking-widest text-amber-700">Why Yerni</span>
                <h2 className="font-display mt-1 text-[28px] font-semibold leading-9 text-[#0F1B33] md:text-[36px] md:leading-[44px]">A product partner, not just a vendor.</h2>
                <p className="mt-2 text-[15px] text-[#45506A]">Why founders and product teams trust Yerni: clear communication, visible milestones, and production-minded engineering — from first commit to long-term maintenance.</p>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {VALUES.map((v) => (
                  <div key={v.title} className="group flex flex-col gap-2 transition-transform duration-300 hover:-translate-y-1">
                    <div className={`mb-1 flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 ${v.color}`}>
                      <Icon name={v.icon} className="text-xl" />
                    </div>
                    <h3 className="font-display text-[20px] font-semibold leading-7 text-[#0F1B33]">{v.title}</h3>
                    <p className="text-[13px] leading-5 text-[#45506A]">{v.desc}</p>
                  </div>
                ))}
                <a href="#contact" className="group flex flex-col justify-center gap-2 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="font-display text-[20px] font-semibold leading-7 text-[#0F1B33]">Have a product in mind?</span>
                  <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-amber-700">
                    <span>Start a project</span>
                    <Icon name="arrow-right" className="text-[18px] transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </div>
            </div>
            </Reveal>
          </section>

          {/* ABOUT */}
          <section id="about" className="mx-auto w-full max-w-5xl scroll-mt-24 px-5 py-12 md:px-14">
            <Reveal variant="depth">
              <div className="flex flex-col items-center gap-8 rounded-3xl border border-stone-200/90 bg-white p-8 text-center shadow-[0_8px_32px_rgba(15,27,51,0.05)] md:flex-row md:p-12 md:text-left">
                <Tilt className="shrink-0" max={18}>
                  <div className="rounded-2xl bg-[#F5F2EC] p-4">
                    <Image src="/images/founder-mark.png" alt="Yerni Teja's founder mark" width={160} height={160} className="h-32 w-32 md:h-40 md:w-40" />
                  </div>
                </Tilt>
                <div>
                  <span className="text-[12px] font-semibold uppercase tracking-widest text-amber-700">About</span>
                  <h2 className="font-display mt-1 text-[28px] font-semibold leading-9 text-[#0F1B33]">Founded by Yerni Teja</h2>
                  <p className="mt-3 text-[15px] leading-7 text-[#45506A]">
                    The studio is named for Yerni Mamba of Visakhapatnam. You work directly with the person building your product, from the first conversation to long after launch.
                  </p>
                  <a href={PORTFOLIO_URL} className="group mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-amber-700">
                    <span>See the founder&rsquo;s portfolio</span>
                    <Icon name="arrow-up-right" className="text-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </section>

          {/* CTA */}
          <section id="contact" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-16 md:px-14">
            <Reveal>
            <div className="relative flex flex-col items-center overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-8 text-center shadow-[0_16px_48px_rgba(15,27,51,0.06)] transition-shadow duration-500 hover:shadow-[0_24px_64px_rgba(15,27,51,0.10)] md:p-24">
              <div className="animate-glow pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-100/50 blur-3xl" />
              <div className="animate-glow pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl" />
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-stone-200 bg-[#F5F2EC] text-[#0F1B33] shadow-sm">
                <Icon name="mail" className="text-3xl" />
              </div>
              <span className="mb-2 text-[12px] font-semibold uppercase tracking-widest text-amber-700">Start a Project</span>
              <h2 className="font-display mb-4 max-w-2xl text-[28px] font-bold leading-9 text-[#0F1B33] md:text-[40px] md:leading-[48px]">
                Have a product in mind? Let&rsquo;s build it.
              </h2>
              <p className="mb-8 max-w-xl text-[18px] leading-7 text-[#45506A]">
                New products, web applications, mobile apps, backend systems, e-commerce, AI integrations — or an existing product that needs improvement and maintenance.
              </p>
              <InquiryForm />
              <div className="mb-6 flex flex-col items-center gap-4 sm:flex-row">
                <CopyEmailButton />
              </div>
              <p className="text-[13px] text-stone-600">
                Direct:{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#0F1B33] underline-offset-4 hover:underline">
                  {CONTACT_EMAIL}
                </a>{" "}
                •{" "}
                <a href={CONTACT_PHONE_HREF} className="font-medium text-[#0F1B33] underline-offset-4 hover:underline">
                  {CONTACT_PHONE_DISPLAY}
                </a>{" "}
                • Typical response within 24 hours
              </p>
            </div>
            </Reveal>
          </section>
        </div>
      </main>

      <footer className="relative z-10 mt-auto w-full border-t border-stone-200/90 bg-[#F5F2EC] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center md:flex-row md:px-14 md:text-left">
          <div className="flex items-center gap-3">
              <YMark className="h-16 w-16 shrink-0" />
            <div className="flex flex-col gap-1">
              <span className="font-display text-[20px] font-bold uppercase tracking-wider text-[#0F1B33]">Yerni</span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">Digital Product Studio</span>
              <p className="max-w-sm text-[13px] text-[#45506A]">Building and evolving websites, mobile apps, backend systems, and AI-powered digital products.</p>
              <p className="text-[12px] font-semibold uppercase tracking-widest text-stone-600">BUILD. LEARN. RISE.</p>
              <p className="text-[13px] text-[#45506A]">
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline-offset-4 hover:text-[#0F1B33] hover:underline">
                  {CONTACT_EMAIL}
                </a>{" "}
                •{" "}
                <a href={CONTACT_PHONE_HREF} className="underline-offset-4 hover:text-[#0F1B33] hover:underline">
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <a href="#services" className="text-[12px] font-semibold text-[#45506A] transition-colors duration-200 hover:text-[#0F1B33]">Services</a>
            <a href="#selected-works" className="text-[12px] font-semibold text-[#45506A] transition-colors duration-200 hover:text-[#0F1B33]">Work</a>
            <a href="#about" className="text-[12px] font-semibold text-[#45506A] transition-colors duration-200 hover:text-[#0F1B33]">About</a>
            <a href="#process" className="text-[12px] font-semibold text-[#45506A] transition-colors duration-200 hover:text-[#0F1B33]">Process</a>
            <a href="#contact" className="text-[12px] font-semibold text-[#45506A] transition-colors duration-200 hover:text-[#0F1B33]">Contact</a>
          </div>
          <div className="text-[13px] text-stone-600">© 2026 Yerni</div>
        </div>
      </footer>
    </div>
  );
}
