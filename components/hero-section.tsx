import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden px-6 pb-20 pt-36 lg:px-8 lg:pb-32 lg:pt-44"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Online Business Manager
          </span>

          <h1 className="mt-6 text-balance font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            La croissance stratégique commence par des opérations{" "}
            <span className="italic text-accent">impeccables</span>.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            J&apos;aide les fondateurs et dirigeants à reprendre le contrôle de
            leur entreprise en structurant leurs systèmes, en pilotant leurs
            équipes et en transformant le chaos opérationnel en croissance
            durable.
          </p>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3 hover:bg-foreground/90"
            >
              Réserver un appel découverte
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              Découvrir mes services
            </a>
          </div>

          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { value: "8+", label: "Années d'expérience" },
              { value: "40+", label: "Projets pilotés" },
              { value: "100%", label: "Sur-mesure" },
            ].map((s) => (
              <div key={s.label}>
                <dt className="font-serif text-3xl font-semibold text-foreground">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -right-4 -top-4 size-full rounded-2xl border border-accent/40" />
            <img
              src="/images/faniry-portrait.png"
              alt="Portrait de Faniry Razafy, Online Business Manager"
              className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
