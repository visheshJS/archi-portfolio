'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react'
import type { PortfolioImage } from '@/data/site'

const MIN = 1
const MAX = 5

export function ImageLightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: PortfolioImage[]
  index: number | null
  onClose: () => void
  onIndexChange: (i: number) => void
}) {
  const open = index !== null
  const current = open ? images[index] : null
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const reset = useCallback(() => {
    setScale(1)
    setOffset({ x: 0, y: 0 })
  }, [])

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return
      reset()
      onIndexChange((index + dir + images.length) % images.length)
    },
    [index, images.length, onIndexChange, reset],
  )

  const zoomTo = useCallback((next: number) => {
    const clamped = Math.min(MAX, Math.max(MIN, next))
    setScale(clamped)
    if (clamped === 1) setOffset({ x: 0, y: 0 })
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === '+' || e.key === '=') zoomTo(scale + 0.75)
      else if (e.key === '-') zoomTo(scale - 0.75)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [open, onClose, go, zoomTo, scale])

  useEffect(() => {
    if (!open) reset()
  }, [open, reset])

  return (
    <AnimatePresence>
      {open && current ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption ?? current.alt}
          className="fixed inset-0 z-[100] flex flex-col bg-primary text-primary-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8">
            <p className="text-xs uppercase tracking-[0.3em] tabular-nums text-accent">
              {String(index! + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </p>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => zoomTo(scale - 0.75)} disabled={scale <= MIN} className="flex size-10 items-center justify-center transition-colors hover:text-accent disabled:opacity-30" aria-label="Zoom out">
                <Minus className="size-4" />
              </button>
              <span className="w-12 text-center text-xs tabular-nums">{Math.round(scale * 100)}%</span>
              <button type="button" onClick={() => zoomTo(scale + 0.75)} disabled={scale >= MAX} className="flex size-10 items-center justify-center transition-colors hover:text-accent disabled:opacity-30" aria-label="Zoom in">
                <Plus className="size-4" />
              </button>
              <button ref={closeRef} type="button" onClick={onClose} className="ml-2 flex size-10 items-center justify-center border border-primary-foreground/30 transition-colors hover:bg-primary-foreground hover:text-primary" aria-label="Close viewer">
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 touch-none overflow-hidden"
            style={{ cursor: scale > 1 ? 'grab' : 'zoom-in' }}
            onWheel={(e) => zoomTo(scale - e.deltaY * 0.0025)}
            onPointerDown={(e) => {
              ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
              drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y, moved: false }
            }}
            onPointerMove={(e) => {
              const d = drag.current
              if (!d) return
              const dx = e.clientX - d.x
              const dy = e.clientY - d.y
              if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true
              if (scale > 1) setOffset({ x: d.ox + dx, y: d.oy + dy })
            }}
            onPointerUp={(e) => {
              const d = drag.current
              drag.current = null
              if (!d) return
              const dx = e.clientX - d.x
              if (!d.moved) {
                zoomTo(scale > 1 ? 1 : 2.5)
              } else if (scale === 1 && Math.abs(dx) > 60) {
                go(dx < 0 ? 1 : -1)
              }
            }}
          >
            <motion.div
              key={current.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center justify-center p-3 md:p-8"
            >
              {/* Full-resolution original so drawings stay legible when zoomed */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                draggable={false}
                className="max-h-full max-w-full select-none object-contain transition-transform duration-150 ease-out"
                style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
              />
            </motion.div>

            {images.length > 1 ? (
              <>
                <button type="button" onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} onClick={() => go(-1)} className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center bg-primary/80 transition-colors hover:bg-primary-foreground hover:text-primary md:left-6" aria-label="Previous image">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} onClick={() => go(1)} className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center bg-primary/80 transition-colors hover:bg-primary-foreground hover:text-primary md:right-6" aria-label="Next image">
                  <ChevronRight className="size-5" />
                </button>
              </>
            ) : null}
          </div>

          <div className="flex flex-col gap-1 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="font-serif text-xl font-light">{current.caption ?? current.alt}</p>
            <p className="text-xs tracking-[0.15em] text-primary-foreground/70">
              Click or tap to zoom · drag to pan · arrow keys to browse
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
