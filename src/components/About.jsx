import Container from "./Container"
import SectionShell from "./SectionShell"
import Reveal from "./Reveal"
import aboutImg from "../assets/about.png"
import { Camera, Users, Award, Heart } from "lucide-react"

export default function About() {
  const stats = [
    { icon: Camera, value: "500+", label: "Projects Completed" },
    { icon: Users, value: "300+", label: "Happy Clients" },
    { icon: Award, value: "50+", label: "Events Completed" },
    { icon: Heart, value: "9+", label: "Years Experience" },
  ]

  return (
    <SectionShell
      id="about"
      className="py-20 bg-white dark:bg-slate-950"
      topDivider
      bottomDivider
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        {/* LEFT IMAGE (masuk dari kiri) */}
        <Reveal from="left">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-blue-500/10 via-fuchsia-500/10 to-emerald-500/10 blur-xl" />
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
              <img
                src={aboutImg}
                alt="About our studio"
                className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[420px]"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>

        {/* RIGHT CONTENT (masuk dari kanan) */}
        <Reveal from="right" delay={120}>
          <div>
            <p className="text-sm font-medium tracking-widest text-blue-600 dark:text-blue-400">
              ABOUT
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              About Our Studio
            </h2>

            <div className="mt-5 space-y-4 text-slate-600 dark:text-slate-300">
              <p>
                Halo! Kami adalah fotografer profesional yang berfokus pada pengabadian momen penuh makna. Bagi kami, fotografi bukan sekadar mengambil gambar, tetapi menangkap emosi, cerita, dan keindahan dalam setiap detik.
              </p>
              <p>
                Kami menganggap setiap momen sebagai kesempatan untuk menciptakan kenangan yang abadi. Dengan pengalaman yang luas dan keterampilan yang handal, kami berkomitmen untuk memberikan hasil yang luar biasa kepada setiap klien.
              </p>
            </div>

            {/* STATS (muncul bertahap / stagger) */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {stats.map((s, idx) => (
                <Reveal key={s.label} from="up" delay={220 + idx * 90}>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950">
                    <div className="text-slate-300 dark:text-slate-700">
                      <s.icon size={18} />
                    </div>

                    <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">
                      {s.value}
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  )
}
