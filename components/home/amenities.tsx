
"use client"

import { motion } from "framer-motion"
import {
  Armchair,
  BatteryCharging,
  BedDouble,
  Car,
  Clapperboard,
  CookingPot,
  Flame,
  Gamepad2,
  LayoutPanelTop,
  Snowflake,
  Trees,
  Tv,
  Waves,
  Wifi,
} from "lucide-react"

const amenities = [
  {
    title: "Private Pool",
    description: "Your own pool for slow mornings, sunny afternoons, and unhurried evenings.",
    icon: Waves,
  },
  {
    title: "Bedrooms",
    description: "Comfortable bedrooms give every guest space to settle in and unwind.",
    icon: BedDouble,
  },
  {
    title: "Home Theatre",
    description: "Settle in for a larger-than-life movie night in the dedicated theatre lounge.",
    icon: Clapperboard,
  },
  {
    title: "WiFi",
    description: "Stay connected throughout the villa with dependable wireless internet.",
    icon: Wifi,
  },
  {
    title: "Smart TV",
    description: "Enjoy your favourite shows and films in comfort during your stay.",
    icon: Tv,
  },
  {
    title: "Air Conditioning",
    description: "Relax in cool comfort across the villa, whatever the weather outside.",
    icon: Snowflake,
  },
  {
    title: "BBQ Area",
    description: "Gather outdoors and make an easy evening of great food and conversation.",
    icon: Flame,
  },
  {
    title: "Parking",
    description: "Convenient on-site parking lets your arrival and departure stay effortless.",
    icon: Car,
  },
  {
    title: "Kitchen",
    description: "A well-equipped kitchen gives you the freedom to dine on your own schedule.",
    icon: CookingPot,
  },
  {
    title: "Balcony",
    description: "Step out for fresh air, quiet moments, and views of the surrounding hills.",
    icon: LayoutPanelTop,
  },
  {
    title: "Power Backup",
    description: "Reliable backup power keeps your stay comfortable and uninterrupted.",
    icon: BatteryCharging,
  },
  {
    title: "Garden",
    description: "Enjoy a peaceful outdoor setting made for slow mornings and golden evenings.",
    icon: Trees,
  },
  {
    title: "Indoor Games",
    description: "Keep the fun going with games for easy, unhurried time together indoors.",
    icon: Gamepad2,
  },
  {
    title: "Outdoor Seating",
    description: "Relax outside with a comfortable space for conversations, coffee, and sunsets.",
    icon: Armchair,
  },
]

export default function AboutVilla() {
  return (
    <section
      id="amenities"
      className="bg-[#f8f7f4] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-stone-500">
            THE SILVERRAY EXPERIENCE
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.03em] text-stone-950 sm:text-5xl">
            Why Guests Love SilverRay Villa
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon

            return (
              <motion.article
                key={amenity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-2xl border border-stone-200 bg-white p-7 transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(41,37,36,0.10)] sm:p-8"
              >
                <div className="flex size-11 items-center justify-center rounded-full bg-stone-100 text-stone-900 transition-colors duration-300 group-hover:bg-stone-900 group-hover:text-white">
                  <Icon className="size-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-8 font-serif text-2xl tracking-[-0.02em] text-stone-950">
                  {amenity.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-stone-600">
                  {amenity.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
