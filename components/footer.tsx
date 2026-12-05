import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { navLinks, site } from '@/data/site'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-16 md:px-10 md:py-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <p className="font-serif text-5xl font-light tracking-wide md:text-7xl">{site.name}</p>
            <p className="text-xs uppercase tracking-[0.35em] text-accent">{site.title} · {site.tagline}</p>
          </div>
          <a
            href="#top"
            className="flex items-center gap-3 self-start text-xs uppercase tracking-[0.3em] transition-colors hover:text-accent md:self-auto"
          >
            Back to top
            <span className="flex size-10 items-center justify-center border border-primary-foreground/40">
              <ArrowUp className="size-4" aria-hidden />
            </span>
          </a>
        </div>

        <div className="grid gap-10 border-t border-primary-foreground/20 pt-10 sm:grid-cols-2 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Pages</p>
            <ul className="flex flex-col gap-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Elsewhere</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a href={site.instagram.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                  Instagram — {site.instagram.handle}
                </a>
              </li>
              <li>
                {site.linkedin.url ? (
                  <a href={site.linkedin.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                    LinkedIn — {site.linkedin.label}
                  </a>
                ) : (
                  <span>LinkedIn — {site.linkedin.label}</span>
                )}
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-accent">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Portfolio</p>
            <a href={site.portfolioPdf} download className="text-sm transition-colors hover:text-accent">
              Download portfolio PDF
            </a>
          </div>
        </div>

        <p className="text-xs tracking-[0.2em] text-primary-foreground/70">
          © {new Date().getFullYear()} {site.name}. All works shown are original.
        </p>
      </div>
    </footer>
  )
}
