import { ArrowRight, Sparkles } from "lucide-react"
import Container from "./Container"
import heroBg from "../assets/hero-bg.jpg"

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* BACKGROUND IMAGE (zoom + blur) */}
      <div
        className="absolute inset-0 scale-110 blur-sm"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* OVERLAY supaya teks kebaca */}
      <div className="absolute inset-0 bg-white/80 dark:bg-slate-950/75" />

      {/* GRADIENT GLOW */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl dark:bg-blue-500/10" />
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl dark:bg-fuchsia-500/10" />
      </div>

      {/* DIVIDER BAWAH */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-slate-300/70 to-transparent dark:via-slate-700/70" />

      {/* CONTENT */}
      <Container className="relative z-10 grid min-h-[calc(100vh-64px)] items-center gap-10 py-16 lg:grid-cols-2">
        <div className="animate-[fadeInUp_.6s_ease-out]">
          {/* BADGE */}
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm text-slate-700 backdrop-blur dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
            <Sparkles size={16} />
            Full animation • Responsive • Light/Dark
          </div> */}

          {/* TITLE */}
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Capturing Life&apos;s{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Beautiful Moments
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-4 max-w-xl text-base text-slate-700 dark:text-slate-200">
            Layanan fotografi profesional untuk mengubah setiap momen berharga menjadi kenangan yang abadi.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 active:translate-y-0 dark:bg-white dark:text-slate-900"
            >
              View Portfolio
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-900 backdrop-blur transition hover:-translate-y-0.5 active:translate-y-0 dark:border-slate-800 dark:bg-slate-950/50 dark:text-white"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* spacer kanan */}
        <div className="hidden lg:block" />
      </Container>
    </section>
  )
}
