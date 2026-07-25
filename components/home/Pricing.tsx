"use client"
import { siteConfig } from "@/lib/site";
import { scrollToContact } from "@/lib/scrollToContact";
import { motion } from "framer-motion"
import {
  Car,
  Check,
  Clock3,
  CookingPot,
  CreditCard,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Tv,
  Waves,
  Wifi,
} from "lucide-react"

const includedFeatures = [
  { label: "Private Swimming Pool", icon: Waves },
  { label: "High-Speed WiFi", icon: Wifi },
  { label: "Free Parking", icon: Car },
  { label: "Fully Equipped Kitchen", icon: CookingPot },
  { label: "Private Home Theatre", icon: Tv },
]

const villaRules = [
  { label: "Check-in", detail: "1:00 PM", icon: Clock3 },
  { label: "Check-out", detail: "11:00 AM", icon: Clock3 },
  { label: "No Smoking", detail: "Throughout the villa", icon: ShieldCheck },
  { label: "Pets Allowed", detail: "Additional charges apply", icon: PawPrint },
]

const bookingNotes = [
  "50% advance payment is required to confirm your booking.",
  "Full payment must be completed before check-in.",
  "A refundable security deposit of ₹3,000 is collected during check-in.",
  "The security deposit is refunded within approximately 2 hours after checkout, subject to the villa rules and inspection.",
  "No refund for booking cancellations.",
]

export default function Pricing() {


  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-stone-950 px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <motion.header
          className="max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-white/55">
            PRICING
          </p>
          <h2
            id="pricing-heading"
            className="mt-4 font-serif text-4xl tracking-[-0.03em] sm:text-5xl"
          >
            Luxury Stay. Transparent Pricing.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
            Enjoy a premium stay with transparent pricing and no hidden charges.
          </p>
        </motion.header>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-white px-7 py-8 text-stone-950 shadow-[0_30px_80px_rgba(0,0,0,0.3)] sm:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 size-52 -translate-y-1/2 translate-x-1/2 rounded-full bg-amber-100/70 blur-3xl"
            />
            <div className="relative">
              <div className="flex size-12 items-center justify-center rounded-full bg-stone-950 text-white">
                <Sparkles className="size-5" strokeWidth={1.5} />
              </div>
              <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-stone-500">
                VILLA STAY
              </p>
              <p className="mt-3 font-serif text-6xl tracking-[-0.05em] sm:text-7xl">
                ₹7,500
              </p>
              <p className="mt-2 text-sm font-medium text-stone-600">Per Night</p>

              <div className="mt-10 border-t border-stone-200 pt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-stone-500">
                  REFUNDABLE SECURITY DEPOSIT
                </p>
                <p className="mt-2 font-serif text-3xl tracking-[-0.03em]">₹3,000</p>
              </div>
            </div>
          </motion.article>

          <div className="grid gap-5 sm:grid-cols-2">
            <motion.section
              aria-labelledby="included-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm sm:col-span-2 sm:p-8"
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-white/55">
                WHAT&apos;S INCLUDED
              </p>
              <h3 id="included-heading" className="mt-3 font-serif text-3xl tracking-[-0.03em]">
                Everything for an easy escape.
              </h3>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {includedFeatures.map((feature, index) => {
                  const Icon = feature.icon

                  return (
                    <motion.li
                      key={feature.label}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex items-center gap-3 rounded-2xl border border-white/10 bg-black/15 p-4 ${
                        index === includedFeatures.length - 1 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-amber-100">
                        <Icon className="size-4" strokeWidth={1.5} />
                      </span>
                      <span className="text-sm font-medium text-white/90">{feature.label}</span>
                    </motion.li>
                  )
                })}
              </ul>
            </motion.section>

            <motion.section
              aria-labelledby="rules-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm sm:col-span-2 sm:p-8"
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-white/55">VILLA RULES</p>
              <h3 id="rules-heading" className="mt-3 font-serif text-3xl tracking-[-0.03em]">
                A considered stay for everyone.
              </h3>
              <dl className="mt-7 grid gap-3 sm:grid-cols-2">
                {villaRules.map((rule) => {
                  const Icon = rule.icon

                  return (
                    <div key={rule.label} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                      <Icon className="size-4 text-amber-100" strokeWidth={1.5} />
                      <dt className="mt-4 text-sm font-medium text-white">{rule.label}</dt>
                      <dd className="mt-1 text-sm leading-6 text-white/60">{rule.detail}</dd>
                    </div>
                  )
                })}
              </dl>
            </motion.section>
          </div>
        </div>

        <motion.aside
          aria-labelledby="booking-information-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 rounded-3xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm sm:mt-8 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-amber-100">
              <CreditCard className="size-5" strokeWidth={1.5} />
            </span>
            <div>
              <h3 id="booking-information-heading" className="font-serif text-2xl tracking-[-0.02em]">
                Important Booking Information
              </h3>
              <ul className="mt-5 grid gap-3 text-sm leading-6 text-white/65">
                {bookingNotes.map((note) => (
                  <li key={note} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-amber-100" strokeWidth={1.5} />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.aside>

        <motion.button
          type="button"
          onClick={scrollToContact}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-stone-950 transition-colors hover:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-8"
          aria-label="Book your stay at SilverRay Villa"
        >
          Book Your Stay
        </motion.button>
      </div>
    </section>
  )
}
