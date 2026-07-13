"use client"
"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { Dialog } from "@base-ui/react/dialog"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

import { galleryImages } from "@/lib/gallery"

const categories = [
  "Pool",
  "Bedrooms",
  "Bathrooms",
  "Balcony",
  "Kitchen",
  "Living Room",
  "Home Theatre",
  "Exterior",
] as const

type GalleryCategory = (typeof categories)[number]
type GalleryFilter = GalleryCategory | "All"

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>("All")
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const visibleImages = useMemo(
    () =>
      activeCategory === "All"
        ? galleryImages
        : galleryImages.filter((image) => image.category === activeCategory),
    [activeCategory],
  )

  const selectedImage = selectedIndex === null ? undefined : visibleImages[selectedIndex]

  const closeLightbox = useCallback(() => setSelectedIndex(null), [])

  const showPrevious = useCallback(() => {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null || visibleImages.length < 2) return currentIndex

      return (currentIndex - 1 + visibleImages.length) % visibleImages.length
    })
  }, [visibleImages.length])

  const showNext = useCallback(() => {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null || visibleImages.length < 2) return currentIndex

      return (currentIndex + 1) % visibleImages.length
    })
  }, [visibleImages.length])

  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox()
      if (event.key === "ArrowLeft") showPrevious()
      if (event.key === "ArrowRight") showNext()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [closeLightbox, selectedIndex, showNext, showPrevious])

  return (
    <section id="gallery" className="bg-stone-950 px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-white/55">A GLIMPSE INSIDE</p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] text-white sm:text-5xl">
              A stay made to linger in.
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Gallery categories">
            {(["All", ...categories] as const).map((category) => (
              <button key={category} type="button" onClick={() => { setActiveCategory(category); closeLightbox() }} aria-pressed={activeCategory === category} className={`text-xs font-medium tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${activeCategory === category ? "text-white" : "text-white/45 hover:text-white/80"}`}>
                {category.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleImages.map((image, index) => (
              <motion.button layout key={image.src} type="button" onClick={() => setSelectedIndex(index)} aria-label={`View ${image.alt}`} className={`group relative overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${index === 0 ? "aspect-[16/10] sm:col-span-2 lg:col-span-2" : "aspect-[4/3]"}`} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                <Image src={image.src} alt={image.alt} fill sizes={index === 0 ? "(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 66vw" : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-5 left-5 text-xs font-medium tracking-[0.16em] text-white">{image.category.toUpperCase()}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      {selectedImage && selectedIndex !== null && (
        <Dialog.Root open onOpenChange={(open) => !open && closeLightbox()}>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md" />
            <Dialog.Popup className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none sm:p-8">
              <Dialog.Title className="sr-only">{selectedImage.alt}</Dialog.Title>
              <div className="relative h-full w-full max-w-6xl">
                <Image src={selectedImage.src} alt={selectedImage.alt} fill priority sizes="100vw" className="object-contain" />
                <Dialog.Close className="absolute right-0 top-0 inline-flex size-11 items-center justify-center bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" aria-label="Close gallery image"><X className="size-5" strokeWidth={1.5} /></Dialog.Close>
                {visibleImages.length > 1 && (<>
                  <button type="button" onClick={showPrevious} className="absolute left-0 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" aria-label="Previous image"><ChevronLeft className="size-5" strokeWidth={1.5} /></button>
                  <button type="button" onClick={showNext} className="absolute right-0 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" aria-label="Next image"><ChevronRight className="size-5" strokeWidth={1.5} /></button>
                </>)}
                <p className="absolute bottom-0 left-0 bg-black/35 px-4 py-3 text-xs font-medium tracking-[0.14em] text-white backdrop-blur-md">{selectedImage.category.toUpperCase()} · {selectedIndex + 1} / {visibleImages.length}</p>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </section>
  )
}
