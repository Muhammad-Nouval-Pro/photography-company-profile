export default function SectionShell({
  id,
  children,
  className = "",
  topDivider = true,
  bottomDivider = true,
}) {
  return (
    <section id={id} className={`relative ${className}`}>
      {topDivider && (
        <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-slate-300/70 to-transparent dark:via-slate-700/70" />
      )}

      {children}

      {bottomDivider && (
        <div className="pointer-events-none absolute left-0 bottom-0 h-px w-full bg-gradient-to-r from-transparent via-slate-300/70 to-transparent dark:via-slate-700/70" />
      )}
    </section>
  )
}
