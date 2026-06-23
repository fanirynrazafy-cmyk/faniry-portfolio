import { Workflow, Users, ClipboardList } from "lucide-react"

const services = [
  {
    icon: Workflow,
    title: "Audit des Systèmes & Opérations",
    description:
      "Analyse complète de vos processus, outils et flux de travail pour identifier les points de friction et déployer des systèmes efficaces, automatisés et durables.",
    points: ["Cartographie des processus", "Automatisation", "Choix des outils"],
  },
  {
    icon: Users,
    title: "Gestion d'Équipe",
    description:
      "Coordination, recrutement et accompagnement de vos talents. Je structure votre équipe pour qu'elle soit alignée, responsabilisée et performante au quotidien.",
    points: ["Onboarding & rôles", "Suivi de performance", "Communication interne"],
  },
  {
    icon: ClipboardList,
    title: "Gestion de Projet Stratégique",
    description:
      "Pilotage de vos projets clés de A à Z. Je transforme votre vision en plans d'action concrets, avec des échéances claires et des résultats mesurables.",
    points: ["Planification", "Pilotage & reporting", "Atteinte des objectifs"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-secondary/50 px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Services
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Un accompagnement à la hauteur de vos ambitions
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Trois piliers pour bâtir une entreprise qui fonctionne sans vous, et
            qui grandit avec vous.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                <service.icon className="size-6" />
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2 border-t border-border pt-5">
                {service.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <span className="size-1.5 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
