"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/site";

export default function Contact(): React.JSX.Element {
  const [name, setName] = React.useState<string>("")
  const [email, setEmail] = React.useState<string>("")
  const [message, setMessage] = React.useState<string>("")
  const [errors, setErrors] = React.useState<{ name?: string; email?: string; message?: string }>({})
  const [submitting, setSubmitting] = React.useState<boolean>(false)

  const validate = React.useCallback(() => {
    const next: { name?: string; email?: string; message?: string } = {}
    if (!name.trim()) next.name = "Please enter your name"
    if (!email.trim()) next.email = "Please enter your email"
    if (!message.trim()) next.message = "Please enter a message"
    setErrors(next)
    return Object.keys(next).length === 0
  }, [name, email, message])

  const handleSubmit = React.useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    if (!validate()) return

    setSubmitting(true)

    try {
      const text = `Hi SilverRay Villa,\n\nName: ${name}\n\nEmail: ${email}\n\nMessage:\n${message}\n\nI would like to enquire about booking the villa.`
      const url = `https://wa.me/918591570501?text=${encodeURIComponent(text)}`
      window.open(url, "_blank")
    } catch (err) {
      // noop - do not disrupt UX; could log if needed
      // console.error(err)
    } finally {
      setSubmitting(false)
    }
  }, [name, email, message, submitting, validate])

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.header initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <p className="text-xs font-semibold tracking-[0.18em] text-stone-500">GET IN TOUCH</p>
          <h2 id="contact-heading" className="mt-4 font-serif text-4xl tracking-[-0.03em] text-stone-950 sm:text-5xl">Book or Enquire</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-stone-700 sm:text-lg">Reach out to check availability, requests, or bespoke arrangements for your stay at SilverRay Villa.</p>
        </motion.header>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <form
            action="#"
            onSubmit={handleSubmit}
            className="space-y-4"
            aria-label="Contact form"
            noValidate
          >
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "name-error" : undefined}
                required
                className="w-full rounded-md border border-stone-200 px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
              />
              {errors.name && (
                <p id="name-error" role="alert" className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "email-error" : undefined}
                required
                className="w-full rounded-md border border-stone-200 px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
              />
              {errors.email && (
                <p id="email-error" role="alert" className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us about your dates and needs"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "message-error" : undefined}
                required
                className="w-full rounded-md border border-stone-200 px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
              />
              {errors.message && (
                <p id="message-error" role="alert" className="mt-1 text-sm text-red-600">{errors.message}</p>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={submitting}
                aria-disabled={submitting}
                className={`inline-flex items-center justify-center rounded-full ${submitting ? "bg-stone-700" : "bg-stone-950"} px-6 py-3 text-sm font-semibold text-white transition-colors hover:!bg-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900`}
              >
                {submitting ? "Opening WhatsApp..." : "Send Enquiry"}
              </button>
            </div>
          </form>

          <div className="prose max-w-none text-stone-700">
            <h3 className="font-serif text-2xl">Booking & Contact</h3>
            <p>Prefer to call? Reach us at <a href="tel:+911234567890" className="text-stone-900 underline">+91 12345 67890</a>.</p>
            <p className="mt-4">We usually reply within a few hours. For urgent requests, please call.</p>

            <div className="mt-6">
              <h4 className="text-sm font-medium">Address</h4>
              <address className="not-italic text-sm text-stone-700">SilverRay Villa, Lonavala, Maharashtra</address>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
