'use client'

import { useState, useCallback, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { MediaItem } from '@/data/cars'

interface Props {
  media: MediaItem[]
}

export function MediaCarousel({ media }: Props) {
  const [idx, setIdx] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  const prev = useCallback(() => setIdx(i => (i - 1 + media.length) % media.length), [media.length])
  const next = useCallback(() => setIdx(i => (i + 1) % media.length), [media.length])

  // Keyboard navigation
  useEffect(() => {
    if (!lightbox) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') setLightbox(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, prev, next])

  const current = media[idx]

  const MainMedia = ({ inLightbox = false }: { inLightbox?: boolean }) => {
    if (current.type === 'video') {
      const hasRealSrc = current.src && current.src.length > 0
      return (
        <div className="relative w-full h-full">
          {hasRealSrc ? (
            <video
              key={current.src}
              controls
              poster={current.poster || undefined}
              className="w-full h-full object-cover"
              playsInline
            >
              <source src={current.src} />
            </video>
          ) : (
            <>
              <img
                src={current.poster}
                alt={current.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                <div className="w-16 h-16 rounded-full bg-white/95 shadow-xl flex items-center justify-center">
                  <Play className="w-7 h-7 ml-1 text-[#F97316]" fill="#F97316" />
                </div>
              </div>
            </>
          )}
        </div>
      )
    }
    return (
      <img
        src={current.src}
        alt={current.alt}
        className={cn(
          'w-full h-full object-cover',
          !inLightbox && 'cursor-zoom-in'
        )}
        onClick={!inLightbox ? () => setLightbox(true) : undefined}
      />
    )
  }

  return (
    <>
      {/* Main carousel */}
      <div className="space-y-3">
        {/* Main frame */}
        <div className="relative aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden group">
          <MainMedia />

          {/* Arrows */}
          {media.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105"
              >
                <ChevronLeft className="w-5 h-5 text-[#111827]" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105"
              >
                <ChevronRight className="w-5 h-5 text-[#111827]" />
              </button>
            </>
          )}

          {/* Counter + type badge */}
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between pointer-events-none">
            {current.type === 'video' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-medium">
                <Play className="w-3 h-3" fill="white" /> Видео
              </span>
            )}
            <span className="ml-auto px-2.5 py-1 rounded-full bg-black/50 text-white text-xs font-medium">
              {idx + 1} / {media.length}
            </span>
          </div>
        </div>

        {/* Thumbnails */}
        {media.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none' }}>
            {media.map((item, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={cn(
                  'relative flex-shrink-0 w-20 h-[52px] rounded-xl overflow-hidden transition-all duration-200',
                  i === idx
                    ? 'ring-2 ring-[#F97316] ring-offset-2 opacity-100'
                    : 'opacity-50 hover:opacity-80'
                )}
              >
                {item.type === 'video' && !item.poster ? (
                  <video
                    src={item.src}
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img
                    src={item.type === 'video' ? item.poster : item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                )}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <Play className="w-3.5 h-3.5 text-white" fill="white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setLightbox(false)}
        >
          <button
            onClick={() => setLightbox(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative w-full max-w-5xl mx-4 aspect-[4/3]"
            onClick={e => e.stopPropagation()}
          >
            <MainMedia inLightbox />
          </div>

          {media.length > 1 && (
            <>
              <button
                onClick={e => { e.stopPropagation(); prev() }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={e => { e.stopPropagation(); next() }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
