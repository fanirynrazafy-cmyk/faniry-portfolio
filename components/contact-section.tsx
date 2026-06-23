"use client"

import { useState } from "react"
import { Mail, ArrowRight, Check } from "lucide-react"
import { LinkedinIcon } from "@/components/linkedin-icon"

export function ContactSection() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Contact
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Discutons de votre projet
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Vous souhaitez structurer vos opérations et accélérer votre
            croissance ? Réservons un appel découverte pour explorer comment je
            peux vous accompagner.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href="mailto:hello.faniry@gmail.com"
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-accent/50"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-foreground">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                  Email
                </span>
                <span className="block font-medium text-foreground">
                  hello.faniry@gmail.com
                </span>
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/faniry-razafy"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-accent/50"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-foreground">
                <LinkedinIcon className="size-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                  LinkedIn
                </span>
                <span className="block font-medium text-foreground">
                  Faniry Razafy
                </span>
              </span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm lg:p-10">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Check className="size-7" />
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-foreground">
                Message envoyé
              </h3>
              <p className="mt-2 max-w-xs text-muted-foreground">
                Merci pour votre message. Je vous recontacte sous 48 heures.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nom" id="name" name="name" placeholder="Votre nom" />
                <Field
                  label="Email"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="vous@email.com"
                />
              </div>
              <Field
                label="Entreprise"
                id="company"
                name="company"
                placeholder="Nom de votre entreprise"
                required={false}
              />
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Parlez-moi de votre projet et de vos objectifs…"
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3 hover:bg-foreground/90"
              >
                Réserver un appel découverte
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  name,
  type = "text",
  placeholder,
  required = true,
}: {
  label: string
  id: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </div>
  )
}
