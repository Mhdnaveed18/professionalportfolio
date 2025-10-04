import { useState, useCallback } from 'react'
import Button from './Button'
import ImageLightbox from './ImageLightbox'

export default function ProjectCard({ title, description, stack = [], image, links = {}, gallery = [] }) {
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)

  const hasGallery = Array.isArray(gallery) && gallery.length > 0
  const next = useCallback(() => setIdx((i) => (i + 1) % gallery.length), [gallery.length])
  const prev = useCallback(() => setIdx((i) => (i - 1 + gallery.length) % gallery.length), [gallery.length])

  return (
    <div className="neumo rounded-2xl p-6 md:p-7 hover:-translate-y-0.5">
      <div className="aspect-[16/9] rounded-xl neumo-inset overflow-hidden mb-5">
        {image ? (
          <button onClick={() => { if (hasGallery) { setIdx(0); setOpen(true) } }} className={hasGallery ? 'block h-full w-full' : ''} aria-label={hasGallery ? 'Open gallery' : undefined}>
            <img src={image} alt={title} className="h-full w-full object-cover" />
          </button>
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-white to-gray-100" />
        )}
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-[#1d1d1f] mb-2">{title}</h3>
      <p className="text-sm md:text-base text-black/70 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-5">
        {stack.map((s, i) => (
          <span key={i} className="px-3 py-1 rounded-full text-xs md:text-sm bg-white border border-black/5 shadow-sm">{s}</span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        {hasGallery && (
          <Button onClick={() => { setIdx(0); setOpen(true) }}>View Photos</Button>
        )}
      </div>

      <ImageLightbox
        isOpen={open}
        images={gallery}
        index={idx}
        onClose={() => setOpen(false)}
        onNext={next}
        onPrev={prev}
        title={title}
      />
    </div>
  )
}
