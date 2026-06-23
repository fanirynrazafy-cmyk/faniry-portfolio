import { Check } from "lucide-react"

const expertise = [
  "Optimisation et automatisation des processus",
  "Management et coordination d'équipes",
  "Mise à l'échelle (business scaling)",
]

export function AboutSection() {
  return (
    <section id="a-propos" className="px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -bottom-4 -left-4 size-full rounded-2xl bg-secondary" />
            <img
              src="/images/workspace.png"
              alt="Espace de travail organisé et minimaliste"
              className="relative aspect-square w-full rounded-2xl object-cover shadow-lg"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            À Propos
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Votre partenaire opérationnel de confiance
          </h2>
          <div className="mt-6 space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            <p>
              Je suis Faniry Razafy, Online Business Manager. J&apos;accompagne
              les entrepreneurs et les équipes dirigeantes dans la structuration
              de leurs opérations afin de libérer leur temps et leur permettre
              de se concentrer sur leur vision.
            </p>
            <p>
              Mon expertise couvre l&apos;optimisation des processus, la gestion
              d&apos;équipe et le développement de l&apos;activité. J&apos;allie
              rigueur stratégique et exécution opérationnelle pour transformer
              des entreprises ambitieuses en organisations solides, scalables et
              sereines.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-1">
            {expertise.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-foreground"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <Check className="size-3.5" />
                </span>
                <span className="text-base font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
