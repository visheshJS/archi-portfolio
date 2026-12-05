
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '@/data/site'
import { cn } from '@/lib/utils'

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      {/* MAIN NAVBAR */}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
          scrolled
            ? 'border-b border-border bg-background/95 backdrop-blur-sm'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10"
        >
          <Link
            href="/"
            className="group flex items-center gap-3 text-primary"
            aria-label={`${site.name} — home`}
          >
            <span className="flex size-9 items-center justify-center border border-primary font-serif text-lg leading-none transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              AK
            </span>

            <span className="hidden text-xs font-medium uppercase tracking-[0.35em] sm:inline">
              {site.name}
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={
                    isActive(link.href) ? 'page' : undefined
                  }
                  className="relative py-2 text-xs font-medium uppercase tracking-[0.25em] text-foreground transition-colors hover:text-primary"
                >
                  {link.label}

                  {isActive(link.href) ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-primary"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="flex size-10 items-center justify-center text-primary md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </nav>

        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-primary"
        />
      </header>

      {/* MOBILE MENU — OUTSIDE HEADER */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-16 bottom-0 z-[60] overflow-y-auto bg-primary text-primary-foreground md:hidden"
          >
            <ul className="flex flex-col gap-2 px-6 pt-10 pb-10">
              {[{ href: '/', label: 'Home' }, ...navLinks].map(
                (link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      href={link.href}
                      aria-current={
                        pathname === link.href ? 'page' : undefined
                      }
                      className="flex items-baseline justify-between border-b border-primary-foreground/20 py-4 font-serif text-4xl font-light"
                    >
                      {link.label}

                      <span className="font-sans text-xs tracking-[0.3em]">
                        {String(i).padStart(2, '0')}
                      </span>
                    </Link>
                  </motion.li>
                ),
              )}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
