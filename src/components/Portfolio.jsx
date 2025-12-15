import { useMemo, useState } from "react"
import Container from "./Container"
import SectionShell from "./SectionShell"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"

// assets (punyamu)
import p1 from "../assets/portfolio-1.jpg"
import p2 from "../assets/portfolio-2.png"
import p3 from "../assets/portfolio-3.jpg"
import p4 from "../assets/portfolio-4.jpg"
import p5 from "../assets/portfolio-5.png"
import p6 from "../assets/portfolio-6.jpg"
import p7 from "../assets/portfolio-7.png"
import p8 from "../assets/portfolio-8.jpg"
import p9 from "../assets/portfolio-9.jpg"

const FILTERS = [
  { key: "all", label: "All Work" },
  { key: "weddings", label: "Weddings" },
  { key: "portraits", label: "Portraits" },
  { key: "events", label: "Events" },
  { key: "landscape", label: "Landscape" },
]

export default function Portfolio() {
  const [active, setActive] = useState("all")
  const [selectedImage, setSelectedImage] = useState(null)

  const items = useMemo(
    () => [
      { id: 1, image: p1, title: "Romantic Wedding", category: "weddings" },
      { id: 2, image: p2, title: "Studio Portrait", category: "portraits" },
      { id: 3, image: p3, title: "Corporate Event", category: "events" },
      { id: 4, image: p4, title: "Nature Landscape", category: "landscape" },
      { id: 5, image: p5, title: "Wedding Reception", category: "weddings" },
      { id: 6, image: p6, title: "Family Portrait", category: "landscape" },
      { id: 7, image: p7, title: "Birthday Party", category: "events" },
      { id: 8, image: p8, title: "Beach Sunset", category: "landscape" },
      { id: 9, image: p9, title: "Professional Headshot", category: "portraits" },
    ],
    []
  )

  const filtered = useMemo(() => {
    if (active === "all") return items
    return items.filter((x) => x.category === active)
  }, [active, items])

  return (
    <>
      <SectionShell id="portfolio" topDivider bottomDivider className="py-20">
        <Container>
          {/* Title masuk dari atas */}
          <Reveal from="up">
            <SectionTitle
              kicker="PORTFOLIO"
              title="Our Portfolio"
              desc="A collection of our finest work showcasing moments captured with passion."
            />
          </Reveal>

          {/* Filter Pills masuk dari atas (delay sedikit) */}
          <Reveal from="up" delay={120}>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {FILTERS.map((f) => {
                const isActive = active === f.key
                return (
                  <button
                    key={f.key}
                    onClick={() => setActive(f.key)}
                    className={[
                      "rounded-full px-4 py-2 text-sm font-medium transition",
                      "border",
                      isActive
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm dark:bg-white dark:text-slate-900 dark:border-white"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 dark:bg-slate-950 dark:text-slate-200 dark:border-slate-800 dark:hover:bg-slate-900/40",
                    ].join(" ")}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Grid + animasi stagger */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((it, idx) => (
              <Reveal
                key={it.id}
                from={idx % 3 === 0 ? "left" : idx % 3 === 1 ? "up" : "right"}
                delay={120 + idx * 80}
              >
                <article
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
                  onClick={() => setSelectedImage(it)}
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <img
                      src={it.image}
                      alt={it.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.06]"
                      loading="lazy"
                    />

                    {/* overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                    {/* title (bottom-left) */}
                    <div className="absolute bottom-4 left-4 opacity-0 transition duration-300 group-hover:opacity-100">
                      <p className="text-sm font-semibold text-white drop-shadow">
                        {it.title}
                      </p>
                      <p className="text-xs text-slate-200 drop-shadow">
                        Click to view
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </SectionShell>

      {/* LIGHTBOX OVERLAY */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-h-screen max-w-5xl">
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[85vh] w-auto rounded-md shadow-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-slate-300"
            >
              Close (X)
            </button>
            <div className="mt-4 text-center">
              <h3 className="text-xl font-medium text-white">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
