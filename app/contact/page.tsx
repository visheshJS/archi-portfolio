import type { Metadata } from 'next'
import { AtSign, Download, Mail, Phone, UserRound } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Aayesha Kohli for internships, collaborations and opportunities.',
}

export default function ContactPage() {
  const rows = [
    { icon: Phone, label: 'Phone', value: site.phone, href: site.phoneHref },
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: AtSign, label: 'Instagram', value: site.instagram.handle, href: site.instagram.url, external: true },
    { icon: UserRound, label: 'LinkedIn', value: site.linkedin.label, href: site.linkedin.url, external: true },
  ]

  return (
    <div className="mx-auto grid max-w-7xl gap-16 px-5 pb-28 pt-32 md:px-10 md:pt-44 lg:grid-cols-12">
      <div className="flex flex-col gap-12 lg:col-span-5">
        <SectionHeading as="h1" eyebrow="Contact" title="Let’s talk architecture" intro="Open to internships, professional experience and collaborations." />
        <ul className="flex flex-col border-t border-primary">
          {rows.map(({ icon: Icon, label, value, href, external }) => {
            const content = (
              <>
                <Icon className="size-4 shrink-0 text-primary" aria-hidden />
                <span className="w-24 shrink-0 text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
                <span className="break-all font-serif text-xl text-foreground">{value}</span>
              </>
            )
            return (
              <li key={label} className="border-b border-border">
                {href ? (
                  <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="flex items-center gap-4 py-5 transition-colors hover:bg-accent/40">
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 py-5">{content}</div>
                )}
              </li>
            )
          })}
        </ul>
        <a href={site.portfolioPdf} download className="flex items-center gap-3 self-start border border-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.3em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
          <Download className="size-4" aria-hidden /> Download portfolio PDF
        </a>
      </div>
      <div className="bg-secondary p-6 md:p-12 lg:col-span-6 lg:col-start-7 lg:self-start">
        <h2 className="mb-10 font-serif text-3xl font-light text-primary">Send a message</h2>
        <ContactForm />
      </div>
    </div>
  )
}
