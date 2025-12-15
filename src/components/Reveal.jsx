import { useEffect, useRef, useState } from "react"

export default function Reveal({
  children,
  from = "left",       // "left" | "right" | "up" | "down"
  delay = 0,           // ms
  once = true,
  className = "",
}) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true)
          if (once) obs.disconnect()
        } else if (!once) {
          setShow(false)
        }
      },
      { threshold: 0.15 }
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [once])

  const offsetClass =
    from === "left"
      ? "-translate-x-10"
      : from === "right"
      ? "translate-x-10"
      : from === "up"
      ? "-translate-y-10"
      : "translate-y-10"

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={[
        "transition-all duration-700 ease-out will-change-transform",
        show ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${offsetClass}`,
        className,
      ].join(" ")}
    >
      {children}
    </div>
  )
}
