export default function SectionTitle({ kicker, title, desc }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-medium tracking-widest text-blue-600 dark:text-blue-400">{kicker}</p>

      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>

      {desc ? (
        <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">{desc}</p>
      ) : null}
    </div>
  )
}
