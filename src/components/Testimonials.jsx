import Container from "./Container"
import SectionShell from "./SectionShell"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"

// FOTO PROFILE
import rani from "../assets/testimonials/rani.jpg"
import dimas from "../assets/testimonials/dimas.jpg"
import andi from "../assets/testimonials/andi.jpg"

function TestimonialCard({ quote, name, role, avatar }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950">
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        “{quote}”
      </p>

      <div className="mt-6 flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className="h-12 w-12 rounded-full object-cover ring-2 ring-slate-200 dark:ring-slate-800"
          loading="lazy"
        />

        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {role}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Hasilnya natural banget, moment-moment kecilnya ke-capture semua.",
      name: "Rani",
      role: "Bride",
      avatar: rani,
    },
    {
      quote: "Foto produk jadi kelihatan premium. Revisi cepat dan enak diajak diskusi.",
      name: "Dimas",
      role: "Brand Owner",
      avatar: dimas,
    },
    {
      quote: "On time, komunikatif, dan deliverable rapi. Recommended!",
      name: "Andi",
      role: "Event Organizer",
      avatar: andi,
    },
  ]

  return (
    <SectionShell
      id="testimonials"
      className="py-20 bg-white dark:bg-slate-950"
      topDivider
      bottomDivider
    >
      <Container>
        {/* title masuk dari atas */}
        <Reveal from="up">
          <SectionTitle
            kicker="TESTIMONIALS"
            title="Apa kata mereka."
            desc="Social proof biar calon klien makin yakin."
          />
        </Reveal>

        {/* cards masuk kiri/kanan + stagger */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <Reveal
              key={t.name}
              from={idx % 2 === 0 ? "left" : "right"}
              delay={120 + idx * 90}
            >
              <TestimonialCard {...t} />
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionShell>
  )
}
