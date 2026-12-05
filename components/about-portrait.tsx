
'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { site } from '@/data/site'

export function AboutPortrait() {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="relative mx-auto w-full max-w-md"
      initial={reduce ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduce ? undefined : 'hover'}
      
    >
      {/* Background panel */}
      <motion.div
        aria-hidden
        className="absolute left-[8%] top-[10%] h-[80%] w-[82%] bg-accent"
        variants={{
          hover: {
            x: 28,
            scaleX: 1.08,
            scaleY: 1.04,
            rotate: -3,
          },
        }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 16,
        }}
      />

      {/* Portrait */}
      <motion.div
        className="relative"
        variants={{
          hover: {
            y: -14,
            scale: 1.045,
            rotate: -1.5,
          },
        }}
        transition={{
          type: 'spring',
          stiffness: 140,
          damping: 16,
          mass: 0.7,
        }}
      >
        <Image
          src={site.portrait.src}
          alt={site.portrait.alt}
          width={site.portrait.width}
          height={site.portrait.height}
          priority
          sizes="(min-width: 1024px) 38vw, 90vw"
          className="relative h-auto w-full drop-shadow-[0_8px_12px_rgba(104,13,23,0.08)] transition-[filter] duration-500"
        />
      </motion.div>
    </motion.div>
  )
}
