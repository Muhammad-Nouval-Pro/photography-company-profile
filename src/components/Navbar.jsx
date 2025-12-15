import { useEffect, useState } from "react"
import { Camera, Menu, Moon, Sun, X } from "lucide-react"
import Container from "./Container"

export default function Navbar({ sections, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("home")
  const [scrolled, setScrolled] = useState(false)

  // Deteksi scroll untuk efek navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Active menu berdasarkan section yang terlihat
  useEffect(() => {
    const ids = sections.map((s) => s.id)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.35 }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  // Smooth scroll bawaan (tidak terlalu smooth)
  const goTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <header className="sticky top-0 z-50">
      <div
        className={[
          "border-b transition-all duration-300",
          scrolled
            ? "border-slate-200/60 bg-white/80 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/70"
            : "border-transparent bg-transparent",
        ].join(" ")}
      >
        <Container className="flex h-16 items-center justify-between">
          {/* LOGO */}
          <button
            onClick={() => goTo("home")}
            className="group flex items-center gap-2 rounded-xl px-2 py-1 transition hover:opacity-90"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">
              <Camera size={18} />
            </span>
            <div className="text-left leading-tight">
              <p className="text-sm font-semibold">NOUVAL PHOTO</p>
              {/* <p className="text-xs text-slate-500 dark:text-slate-400">
                Photographer Profile
              </p> */}
            </div>
          </button>

          {/* DESKTOP MENU */}
          <nav className="hidden items-center gap-1 md:flex">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className="relative rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                {active === s.id && (
                  <span className="absolute inset-0 rounded-xl bg-slate-100 dark:bg-slate-900" />
                )}
                <span className="relative">{s.label}</span>
              </button>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-2">
            {/* TOGGLE THEME */}
            <button
              onClick={onToggleTheme}
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white transition hover:scale-[1.02] active:scale-[0.98] dark:border-slate-800 dark:bg-slate-950"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white transition hover:scale-[1.02] active:scale-[0.98] dark:border-slate-800 dark:bg-slate-950 md:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </Container>
      </div>

      {/* MOBILE DRAWER */}
      <div
        className={[
          "fixed inset-0 z-50 md:hidden",
          "bg-black/40 backdrop-blur-sm transition-opacity duration-200",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
        onClick={() => setOpen(false)}
      >
        <aside
          className={[
            "absolute right-3 top-3 w-[min(92vw,380px)] overflow-hidden rounded-2xl border p-3 shadow-xl",
            "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950",
            "transform transition-transform duration-200",
            open ? "translate-x-0" : "translate-x-24",
          ].join(" ")}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-1 pb-2">
            <p className="text-sm font-semibold">Menu</p>
            <button
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid gap-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className={[
                  "flex items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium transition",
                  active === s.id
                    ? "bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-white"
                    : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900/50",
                ].join(" ")}
              >
                <span>{s.label}</span>
                <span className="text-xs text-slate-400">↵</span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </header>
  )
}
