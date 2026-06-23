const steps = [
  {
    number: "01",
    title: "Onboarding",
    description:
      "Nous faisons connaissance et je plonge au cœur de votre entreprise : objectifs, équipe, outils et points de blocage actuels.",
  },
  {
    number: "02",
    title: "Stratégie",
    description:
      "Je conçois une feuille de route opérationnelle claire, priorisée et alignée sur votre vision de croissance à long terme.",
  },
  {
    number: "03",
    title: "Exécution",
    description:
      "Je mets en place les systèmes, coordonne votre équipe et pilote les projets pour des résultats concrets et mesurables.",
  },
  {
    number: "04",
    title: "Croissance",
    description:
      "J'optimise en continu et accompagne la montée en charge pour que votre entreprise scale sereinement et durablement.",
  },
]

export function ProcessSection() {
  return (
    <section id="processus" className="px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Processus
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Une méthodologie éprouvée, étape par étape
          </h2>
        </div>

        <ol className="mt-16 grid gap-y-12 md:grid-cols-4 md:gap-x-8">
          {steps.map((step, i) => (
            <li key={step.number} className="relative">
              <div className="flex items-center gap-4 md:block">
                <span className="font-serif text-5xl font-semibold text-accent/40">
                  {step.number}
                </span>
                <div className="relative mt-0 hidden h-px flex-1 md:mt-6 md:block">
                  <span className="absolute inset-0 bg-border" />
                  {i < steps.length - 1 && (
                    <span className="absolute right-0 top-1/2 size-2 -translate-y-1/2 rounded-full bg-accent" />
                  )}
                  <span className="absolute left-0 top-1/2 size-2 -translate-y-1/2 rounded-full bg-accent" />
                </div>
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
