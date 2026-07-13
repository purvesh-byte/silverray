

import { scrollToContact } from "@/lib/scrollToContact";
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"

const links = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Rooms", href: "#rooms", id: "rooms" },
  { label: "Amenities", href: "#amenities", id: "amenities" },
  { label: "Reviews", href: "#reviews", id: "reviews" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting)

        if (visibleSection) {
          setActiveSection(visibleSection.target.id)
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    requestAnimationFrame(() => closeButtonRef.current?.focus())

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isMenuOpen])

  const navTheme = isScrolled
    ? "border-stone-200/70 bg-white/75 text-stone-950 shadow-[0_12px_35px_rgba(28,25,23,0.10)] backdrop-blur-xl"
    : "border-transparent bg-transparent text-white"

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-10">
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border px-5 transition-all duration-500 sm:px-7 ${navTheme}`}
          aria-label="Primary navigation"
        >
          <a
            href="#home"
            className="font-serif text-xl tracking-[0.08em] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            aria-label="SilverRay Villa home"
          >
            SilverRay
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {links.map((link) => {
              const isActive = activeSection === link.id

              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-2 text-xs font-medium tracking-[0.12em] transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                    isActive ? "opacity-100" : "opacity-70"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className={`hidden min-h-10 items-center justify-center rounded-full px-5 text-xs font-semibold tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:inline-flex ${
                isScrolled
                  ? "bg-stone-950 text-white hover:bg-stone-700"
                  : "bg-white text-stone-950 hover:bg-white/85"
              }`}
            >
              BOOK NOW
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              <Menu className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed inset-0 z-50 flex bg-stone-950/60 p-3 backdrop-blur-sm sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) closeMenu()
            }}
          >
            <motion.div
              className="ml-auto flex h-full w-full max-w-md flex-col rounded-2xl bg-[#f8f7f4] p-6 text-stone-950 shadow-2xl sm:p-8"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <a
                  href="#home"
                  onClick={closeMenu}
                  className="font-serif text-2xl tracking-[0.08em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-950"
                >
                  SilverRay
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  className="inline-flex size-10 items-center justify-center rounded-full hover:bg-stone-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-950"
                  aria-label="Close navigation menu"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-16 flex flex-1 flex-col" aria-label="Mobile navigation">
                {links.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.08 + index * 0.05,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`border-b border-stone-200 py-5 font-serif text-3xl tracking-[-0.02em] transition-colors hover:text-stone-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-950 ${
                      activeSection === link.id ? "text-stone-950" : "text-stone-500"
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-8 inline-flex min-h-13 items-center justify-center rounded-full bg-stone-950 px-6 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-950"
              >
                BOOK YOUR STAY
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/*
app/page.tsx

import Navbar from "@/components/navbar"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>{...}</main>
    </>
  )
}
*/
