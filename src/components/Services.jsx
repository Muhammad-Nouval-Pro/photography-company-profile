import Container from "./Container"
import SectionShell from "./SectionShell"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"
import {
  Heart,
  UserRound,
  Briefcase,
  Users,
  PartyPopper,
  Mountain,
  Camera,
} from "lucide-react"

import s1 from "../assets/service-1.png"
import s2 from "../assets/service-2.png"
import s3 from "../assets/service-3.png"
import s4 from "../assets/service-4.jpg"
import s5 from "../assets/service-5.jpg"
import s6 from "../assets/service-6.jpg"

function ServiceCard({ icon, image, title, desc }) {
  const IconComp = icon || Camera

  return (
    <div className="group relative">
      {/* gradient border on hover */}
      {/* <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-blue-500/40 via-fuchsia-500/35 to-emerald-500/35 opacity-0 blur-[1px] transition duration-300 group-hover:opacity-100" /> */}

      <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl dark:border-slate-800 dark:bg-slate-950">
        {/* image */}
        <div className="relative h-44 overflow-hidden sm:h-48">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.06]"
            loading="lazy"
          />

          {/* overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

          {/* icon badge */}
          <div className="absolute bottom-3 left-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-slate-900 text-white shadow-md ring-1 ring-black/10 transition duration-300 group-hover:scale-105 dark:bg-white dark:text-slate-900">
              <IconComp size={18} />
            </div>
          </div>
        </div>

        {/* content */}
        <div className="p-6">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {desc}
          </p>

          {/* underline accent */}
          <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-0 transition duration-300 group-hover:opacity-100 dark:via-slate-800" />
        </div>
      </article>
    </div>
  )
}

export default function Services() {
  const items = [
    {
      icon: Heart,
      image: s1,
      title: "Wedding Photography",
      desc: "Mengabadikan setiap momen sakral dan penuh emosi di hari istimewa Anda dengan hasil foto yang elegan dan tak lekang oleh waktu.",
    },
    {
      icon: UserRound,
      image: s2,
      title: "Portrait Photography",
      desc: "Mengabadikan setiap momen penuh makna dan emosi di hari istimewa Anda dengan hasil foto yang elegan dan tak lekang oleh waktu.",
    },
    {
      icon: Briefcase,
      image: s3,
      title: "Corporate Events",
      desc: "Documentasi acara bisnis dan konferensi dengan fotografi profesional.",
    },
    {
      icon: Users,
      image: s4,
      title: "Family & Maternity",
      desc: "Mengabadikan momen kebersamaan keluarga serta masa kehamilan dengan foto yang hangat, natural, dan penuh makna.",
    },
    {
      icon: PartyPopper,
      image: s5,
      title: "Event Photography",
      desc: "Dokumentasi berbagai acara seperti pesta, perayaan, dan momen spesial lainnya dengan hasil foto yang profesional dan berkesan.",
    },
    {
      icon: Mountain,
      image: s6,
      title: "Landscape & Travel",
      desc: "Fotografi lanskap dan perjalanan yang menangkap keindahan alam serta suasana setiap destinasi secara autentik.",
    },
  ]

  return (
    <SectionShell
      id="services"
      className="py-20 bg-slate-50 dark:bg-slate-950/60"
      topDivider
      bottomDivider
    >
      <Container>
        {/* Title masuk dari atas */}
        <Reveal from="up">
          <SectionTitle
            kicker="SERVICES"
            title="Our Services"
            desc="Professional photography services tailored to your unique needs."
          />
        </Reveal>

        {/* Cards: animasi stagger */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, idx) => (
            <Reveal
              key={it.title}
              from={idx % 3 === 0 ? "left" : idx % 3 === 1 ? "up" : "right"}
              delay={120 + idx * 90}
            >
              <ServiceCard {...it} />
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionShell>
  )
}
