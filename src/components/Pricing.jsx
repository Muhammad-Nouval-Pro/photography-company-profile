import { CheckCircle2 } from "lucide-react"
import Container from "./Container"
import SectionShell from "./SectionShell"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"

function PriceCard({ title, price, features, recommended = false, delay = 0 }) {
    return (
        <div className={`relative flex flex-col rounded-3xl border p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl ${recommended
            ? "bg-slate-900 text-white border-slate-900 ring-4 ring-slate-900/20 dark:bg-white dark:text-slate-900 dark:border-white dark:ring-white/20"
            : "bg-white text-slate-900 border-slate-200 dark:bg-slate-950 dark:text-white dark:border-slate-800"
            }`}>

            {recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500 to-fuchsia-500 px-4 py-1 text-xs font-bold text-white shadow-lg">
                    MOST POPULAR
                </div>
            )}

            <div className="mb-8">
                <h3 className={`text-lg font-semibold ${recommended ? "text-slate-200 dark:text-slate-600" : "text-slate-500 dark:text-slate-400"}`}>
                    {title}
                </h3>
                <div className="mt-4 flex items-baseline">
                    <span className="text-4xl font-bold tracking-tight">
                        Rp {price}
                    </span>
                    <span className={`ml-1 text-sm ${recommended ? "text-slate-400 dark:text-slate-500" : "text-slate-400 dark:text-slate-600"}`}>
                        / session
                    </span>
                </div>
            </div>

            <div className="mb-8 flex-1 space-y-4">
                {features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                        <CheckCircle2 size={20} className={recommended ? "text-blue-400 dark:text-blue-600" : "text-blue-600 dark:text-blue-400"} />
                        <span className="text-sm leading-tight">{feature}</span>
                    </div>
                ))}
            </div>

            <button
                onClick={() => {
                    const text = `Halo, saya tertarik dengan paket ${title} seharga Rp ${price}. Boleh info lebih lanjut?`
                    window.open(`https://wa.me/6285780122260?text=${text}`, "_blank")
                }}
                className={`w-full rounded-xl py-3 text-sm font-semibold transition ${recommended
                    ? "bg-white text-slate-900 hover:bg-slate-100 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                    : "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                    }`}>
                Choose Plan
            </button>
        </div>
    )
}

export default function Pricing() {
    const packages = [
        {
            title: "Basic Portrait",
            price: "750k",
            features: [
                "Sesi foto 1 jam",
                "1 Lokasi (Studio/Outdoor)",
                "20 Foto yang sudah di edit",
                "Gallery Online",
                "1 Outfit Change",
            ],
            recommended: false,
        },
        {
            title: "Wedding Essential",
            price: "5.5jt",
            features: [
                "Dokumentasi hingga 6 jam",
                "Video teaser (1 min)",
                "2 fotografer",
                "200+ Foto yang sudah di edit",
                "Gallery Online",
                "Album foto yang sudah di print",
            ],
            recommended: true,
        },
        {
            title: "Full Brand Package",
            price: "3.5jt",
            features: [
                "3 jam Sesi foto",
                "Foto produk & model",
                "Video reels pendek",
                "50+ Foto yang sudah di edit",
                "Hak penggunaan komersial",

            ],
            recommended: false,
        },
    ]

    return (
        <SectionShell id="pricing" className="py-20 bg-slate-50 dark:bg-slate-950/60" topDivider bottomDivider>
            <Container>
                <Reveal from="up">
                    <SectionTitle
                        kicker="PRICING"
                        title="Simple Pricing"
                        desc="Transparent packages for your photography needs. No hidden fees."
                    />
                </Reveal>

                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {packages.map((pkg, idx) => (
                        <Reveal key={pkg.title} from="up" delay={120 + idx * 100}>
                            <PriceCard {...pkg} />
                        </Reveal>
                    ))}
                </div>
            </Container>
        </SectionShell>
    )
}
