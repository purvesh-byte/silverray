
"use client"

import { useRef } from "react"
import { scrollToContact } from "@/lib/scrollToContact";
import { motion, type Variants, useScroll, useTransform } from "framer-motion"
import { ArrowRight, ChevronDown } from "lucide-react"
import Image from "next/image"
import { siteConfig } from "@/lib/site";
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.18,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"])
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 0.72])

  return (
    <section
      ref={heroRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] overflow-hidden bg-stone-950 text-white"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundY }}
        className="absolute inset-x-0 -top-[10%] bottom-[-10%]"
      >
        <Image
          src="/home/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-black"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.12),transparent_34%),linear-gradient(to_bottom,rgba(0,0,0,0.16),rgba(0,0,0,0.72))]"
      />

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-6 py-24 text-center sm:px-8 lg:px-10"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.p
            variants={itemVariants}
            className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-white/80 sm:text-sm"
          >
            <span aria-hidden="true" className="mr-3 text-amber-200">
              ★★★★★
            </span>
            Luxury Villa in Lonavala
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={itemVariants}
            className="max-w-4xl text-balance font-serif text-5xl font-medium leading-[0.95] tracking-[-0.035em] sm:text-7xl lg:text-8xl"
          >
            SilverRay Villa
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-2xl text-pretty text-base leading-8 text-white/75 sm:text-lg"
          >
            Private pool, theatre lounge, mountain views, and a stay made for
            unhurried escapes.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <a
              onClick={scrollToContact}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-stone-950 shadow-[0_18px_55px_rgba(0,0,0,0.28)] transition duration-300 hover:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              Book Your Stay
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="#gallery"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/35 bg-white/10 px-7 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:border-white/60 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              Explore Villa
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15, duration: 0.7, ease: "easeOut" }}
        className="absolute inset-x-0 bottom-8 z-10 flex justify-center"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          className="flex size-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white/80 backdrop-blur-md"
        >
          <ChevronDown className="size-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
