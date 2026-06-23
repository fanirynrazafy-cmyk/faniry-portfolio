"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Faniry a complètement transformé notre façon de travailler. Nos processus sont enfin clairs, automatisés et notre équipe sait exactement quoi faire. Un gain de temps inestimable.",
    name: "Camille Laurent",
    role: "Fondatrice, Studio Maison",
  },
  {
    quote:
      "Grâce à son pilotage stratégique, nous avons doublé notre capacité de production sans stress. Faniry anticipe les problèmes avant même qu'ils n'arrivent. Une vraie partenaire.",
    name: "Thomas Mercier",
    role: "CEO, Atelier Nord",
  },
  {
    quote:
      "Professionnelle, rigoureuse et profondément humaine. Faniry a structuré notre équipe et nos opérations avec une finesse rare. Je la recommande les yeux fermés.",
    name: "Sarah Benali",
    role: "Directrice, Lumen Conseil",
  },
]

export function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const total = testimonials.length
  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)
  const current = testimonials[index]

  return (
    <section
      id="temoignages"
      className="bg-primary px-6 py-24 text-primary-foreground lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-4xl text-center">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Témoignages
        </span>
        <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Ce que disent mes clients
        </h2>

        <div className="relative mt-14">
          <Quote className="mx-auto size-10 text-accent" />
          <blockquote
            key={index}
            className="mt-8 text-balance font-serif text-2xl font-medium italic leading-relaxed sm:text-3xl"
          >
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <div className="mt-8">
            <p className="text-lg font-semibold">{current.name}</p>
            <p className="mt-1 text-sm text-primary-foreground/70">
              {current.role}
            </p>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Témoignage précédent"
            className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="size-5" />
          </button>

          <div className="flex items-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Aller au témoignage ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 bg-accent"
                    : "w-2 bg-primary-foreground/30 hover:bg-primary-foreground/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Témoignage suivant"
            className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
