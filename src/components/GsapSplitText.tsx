"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

type GsapSplitTextProps = {
  text: string
  className?: string
}

export function GsapSplitText({ text, className }: GsapSplitTextProps) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const ctx = gsap.context(() => {
      const words = ref.current!.querySelectorAll("span")

      // 🔹 FASE 1 — animação inicial
      gsap.fromTo(
        words,
        {
          opacity: 0,
          y: 30,
          filter: "blur(6px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.06,
          duration: 0.6,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(words, { filter: "none" }) // 🔥
          },
        }
      )


      // 🔹 FASE 2 — animação no scroll
      gsap.to(words, {
        y: (i) => 20 - i * 20,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top center",
          end: "+=1000px center",
          scrub: true,
          markers: true
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <h1 ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="inline-block mr-2 will-change-transform"
        >
          {word}
        </span>
      ))}
    </h1>
  )
}
