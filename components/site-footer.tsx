import { Mail } from "lucide-react"
import { LinkedinIcon } from "@/components/linkedin-icon"

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-12 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <a
          href="#accueil"
          className="font-serif text-lg font-semibold tracking-tight text-foreground"
        >
          Faniry Razafy<span className="text-accent">.</span>
        </a>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Faniry Razafy — Online Business Manager
        </p>

        <div className="flex items-center gap-3">
          <a
            href="https://www.linkedin.com/in/faniry-razafy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="size-4" />
          </a>
          <a
            href="mailto:hello.faniry@gmail.com"
            aria-label="Email"
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <Mail className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
