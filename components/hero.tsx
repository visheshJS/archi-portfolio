
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { site } from '@/data/site'

const ease = [0.22, 1, 0.36, 1] as const

function SplitWord({
  word,
  delay,
  className,
}: {
  word: string
  delay: number
  className?: string
}) {
  const reduce = useReducedMotion()

  return (
    <span className={`flex overflow-visible ${className ?? ''}`} aria-hidden>
      {word.split('').map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="inline-block"
          whileHover={
            reduce
              ? undefined
              : {
                  y: -14,
                  scale: 1.04,
                  transition: {
                    type: 'spring',
                    stiffness: 450,
                    damping: 10,
                    mass: 0.7,
                  },
                }
          }
        >
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={reduce ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{
                duration: 0.9,
                delay: delay + i * 0.045,
                ease,
              }}
            >
              {char}
            </motion.span>
          </span>
        </motion.span>
      ))}
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(mouseY, {
    stiffness: 180,
    damping: 18,
    mass: 0.5,
  })

  const rotateY = useSpring(mouseX, {
    stiffness: 180,
    damping: 18,
    mass: 0.5,
  })

  function handlePortraitMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    mouseX.set((x - 0.5) * 25)
    mouseY.set((0.5 - y) * 25)
  }

  function handlePortraitLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduce ? 0 : -60],
  )

  const gridY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduce ? 0 : 40],
  )

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease },
        }

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-24 md:pt-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 md:px-10 md:grid-cols-12 md:gap-8 lg:pb-24">

        {/* LEFT CONTENT */}
        <div className="flex flex-col gap-10 md:col-span-7">

          <motion.p
            {...fade(0.05)}
            className="text-xs uppercase tracking-[0.35em] text-primary"
          >
            {site.title} — {site.tagline}
          </motion.p>

          {/* ANIMATED NAME */}
          <h1
            id="hero-title"
            className="flex flex-col gap-2 font-sans uppercase leading-[0.9] text-primary"
          >
            <span className="sr-only">Aayesha Kohli</span>

            <SplitWord
              word="Aayesha"
              delay={0.15}
              className="text-6xl tracking-[0.06em] sm:text-8xl md:text-7xl lg:text-8xl xl:text-[8.5rem]"
            />

            <SplitWord
              word="Kohli"
              delay={0.45}
              className="pl-[0.9em] text-6xl tracking-[0.06em] text-rose sm:text-8xl md:text-7xl lg:text-8xl xl:text-[8.5rem]"
            />
          </h1>

          {/* INTRODUCTION */}
          <motion.div
            {...fade(0.8)}
            className="flex items-center gap-5"
          >
            <motion.span
              aria-hidden
              className="h-px w-16 origin-left bg-primary"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.85, ease }}
            />

            <p className="max-w-md text-pretty leading-relaxed text-foreground">
              Fourth-year architecture student exploring architecture through
              design, sketching, and photography.
            </p>
          </motion.div>

          {/* ACTION BUTTONS */}
          <motion.div
            {...fade(0.95)}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="group flex items-center gap-3 bg-primary px-7 py-4 text-xs uppercase tracking-[0.3em] text-primary-foreground transition-colors duration-300 hover:bg-foreground"
            >
              View projects

              <ArrowDown
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden
              />
            </Link>

            <a
              href={site.portfolioPdf}
              download
              className="flex items-center gap-3 border border-primary px-7 py-4 text-xs uppercase tracking-[0.3em] text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              <Download className="size-4" aria-hidden />
              Download portfolio
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE — PORTRAIT COMPOSITION */}
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md md:col-span-5 md:max-w-none">

          <div className="relative aspect-[4/5] w-full">

            {/* BURGUNDY BACKGROUND PANEL */}
            <motion.div
              aria-hidden
              className="absolute inset-y-[8%] left-[10%] right-0 bg-primary"
              initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.1, delay: 0.2, ease }}
            />

            {/* DECORATIVE ARCHITECTURAL GRID */}
            <motion.div
              aria-hidden
              style={{ y: gridY }}
              className="absolute -left-2 top-0 h-[70%] w-[55%]"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 1.4, delay: 0.6, ease }}
            >
              <Image
                src="/images/profile/grid.webp"
                alt=""
                fill
                sizes="25vw"
                className="object-cover"
              />
            </motion.div>

            {/* PORTRAIT — PARALLAX + 3D FLOATING EFFECT */}
            <motion.div
              style={{ y: portraitY }}
              className="absolute inset-x-[4%] bottom-0 top-[6%]"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.45, ease }}
            >
              <div
                className="absolute inset-0"
                style={{ perspective: 1000 }}
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
              >
                <motion.div
                  className="group absolute inset-0 origin-bottom"
                  style={{
                    rotateX: reduce ? 0 : rotateX,
                    rotateY: reduce ? 0 : rotateY,
                    transformStyle: 'preserve-3d',
                  }}
                  whileHover={
                    reduce
                      ? undefined
                      : {
                          y: -9,
                          scale: 1.025,
                          transition: {
                            type: 'spring',
                            stiffness: 180,
                            damping: 18,
                          },
                        }
                  }
                >
                  <Image
                    src={site.portrait.src}
                    alt={site.portrait.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-contain object-bottom drop-shadow-[0_12px_25px_rgba(104,13,23,0.18)] transition-[filter] duration-500 group-hover:drop-shadow-[0_28px_45px_rgba(104,13,23,0.45)]"
                  />

                  
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* CAPTION */}
          <motion.p
            {...fade(1.2)}
            className="mt-4 text-right text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
          >
            Banasthali Vidyapith — B.Arch
          </motion.p>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        aria-hidden
        className="mx-auto hidden max-w-7xl items-center gap-3 px-10 pb-10 text-[11px] uppercase tracking-[0.35em] text-muted-foreground lg:flex"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <motion.span
          className="block h-8 w-px bg-primary"
          animate={reduce ? undefined : { scaleY: [0.3, 1, 0.3], originY: 0 }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        Scroll
      </motion.div>
    </section>
  )
}
