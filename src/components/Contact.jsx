import { Mail, MapPin, Phone } from "lucide-react"
import Container from "./Container"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"
import SectionShell from "./SectionShell"

export default function Contact() {
  return (
    <SectionShell
      id="contact"
      className="py-20 bg-slate-50 dark:bg-slate-950/60"
      topDivider
      bottomDivider
    >
      <Container>
        {/* Title masuk dari atas */}
        <Reveal from="up">
          <SectionTitle
            kicker="CONTACT"
            title="Mari wujudkan momen terbaik Anda.."
            desc="Hubungi kami untuk diskusi kebutuhan fotografi Anda—mulai dari wedding, portrait, hingga brand dan event."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* INFO CARD masuk dari kiri */}
          <Reveal from="left" delay={120} className="lg:col-span-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950">
              <div className="grid gap-4 text-sm">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 dark:bg-slate-900">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-slate-600 dark:text-slate-300">
                      +62 857-8012-2260
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 dark:bg-slate-900">
                    <Mail size={18} />
                  </span>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-slate-600 dark:text-slate-300">
                      nouvalphoto@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 dark:bg-slate-900">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-slate-600 dark:text-slate-300">
                      Depok, Indonesia
                    </p>
                  </div>
                </div>
              </div>

              {/* divider halus */}
              <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-slate-800" />

              <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
                Jam kerja: Senin–Sabtu, 09.00–18.00 WIB
              </p>

              <a
                href="https://wa.me/6285780122260?text=Halo,%20saya%20tertarik%20dengan%20jasa%20fotografinya."
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-green-600"
              >
                Chat via WhatsApp
              </a>
            </div>
          </Reveal>

          {/* FORM masuk dari kanan */}
          <Reveal from="right" delay={160} className="lg:col-span-3">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const formData = new FormData(e.target)
                const name = formData.get("name")
                const subject = formData.get("subject")
                const message = formData.get("message")
                const text = `Halo, nama saya ${name}. %0A%0ASubject: ${subject} %0A%0APesan: ${message}`
                window.open(`https://wa.me/6285780122260?text=${text}`, "_blank")
              }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Reveal from="up" delay={220}>
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium">Name</span>
                    <input
                      name="name"
                      required
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 outline-none transition focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-slate-600"
                      placeholder="Nama kamu"
                    />
                  </label>
                </Reveal>

                <Reveal from="up" delay={260}>
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium">Email</span>
                    <input
                      name="email"
                      type="email"
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 outline-none transition focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-slate-600"
                      placeholder="email@contoh.com"
                    />
                  </label>
                </Reveal>

                <Reveal from="up" delay={300} className="sm:col-span-2">
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium">Subject</span>
                    <input
                      name="subject"
                      required
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 outline-none transition focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-slate-600"
                      placeholder="Wedding / Portrait / Brand / Event"
                    />
                  </label>
                </Reveal>

                <Reveal from="up" delay={340} className="sm:col-span-2">
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium">Message</span>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none transition focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-slate-600"
                      placeholder="Jelaskan kebutuhan kamu..."
                    />
                  </label>
                </Reveal>
              </div>

              <Reveal from="up" delay={380}>
                <button className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 active:translate-y-0 dark:bg-white dark:text-slate-900">
                  Send to WhatsApp
                </button>
              </Reveal>
            </form>
          </Reveal>
        </div>
      </Container>
    </SectionShell>
  )
}
