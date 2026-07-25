import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Terms & Conditions for booking and staying at SilverRay Villa.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-stone-950 text-white">
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="mb-12">
          <h1 className="text-4xl font-serif font-bold sm:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mt-4 text-stone-400">
            <strong>Effective Date:</strong> July 25, 2026
          </p>

          <p className="mt-6 text-lg leading-8 text-stone-300">
            By booking or using <strong>SilverRay Villa</strong>, you agree to
            the following Terms & Conditions.
          </p>
        </div>

        <div className="space-y-10">

          <section>
            <h2 className="text-2xl font-semibold">1. Booking</h2>

            <p className="mt-4 text-stone-300 leading-8">
              All bookings are subject to availability.
            </p>

            <p className="mt-3 text-stone-300 leading-8">
              A booking is confirmed only after the required advance payment
              has been received.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              2. Check-in & Check-out
            </h2>

            <ul className="mt-4 list-disc pl-6 space-y-3 text-stone-300 leading-8">
              <li>Check-in: 1:00 PM</li>
              <li>Check-out: 11:00 AM</li>
              <li>
                Early check-in and late check-out are subject to availability.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">3. Payment</h2>

            <p className="mt-4 text-stone-300 leading-8">
              Guests must complete payment according to the agreed booking
              terms.
            </p>

            <p className="mt-3 text-stone-300 leading-8">
              Security deposits, if applicable, will be refunded after
              inspection of the property.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              4. Guest Responsibility
            </h2>

            <p className="mt-4 text-stone-300">
              Guests are responsible for:
            </p>

            <ul className="mt-4 list-disc pl-6 space-y-3 text-stone-300 leading-8">
              <li>Maintaining cleanliness</li>
              <li>Respecting neighboring properties</li>
              <li>Taking care of villa furniture and amenities</li>
            </ul>

            <p className="mt-5 text-stone-300 leading-8">
              Any damages caused during the stay may result in additional
              charges.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              5. Maximum Occupancy
            </h2>

            <p className="mt-4 text-stone-300 leading-8">
              Only the number of guests confirmed during booking are permitted
              to stay at the villa.
            </p>

            <p className="mt-3 text-stone-300 leading-8">
              Additional guests require prior approval.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">6. Noise Policy</h2>

            <p className="mt-4 text-stone-300 leading-8">
              Loud music and parties must comply with local regulations and
              quiet hours.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              7. Smoking & Illegal Activities
            </h2>

            <p className="mt-4 text-stone-300 leading-8">
              Smoking inside the villa and any illegal activities are strictly
              prohibited unless otherwise specified.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">8. Pets</h2>

            <p className="mt-4 text-stone-300 leading-8">
              Pets are allowed only with prior approval.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">9. Liability</h2>

            <p className="mt-4 text-stone-300">
              SilverRay Villa is not responsible for:
            </p>

            <ul className="mt-4 list-disc pl-6 space-y-3 text-stone-300 leading-8">
              <li>Loss of personal belongings</li>
              <li>Injuries resulting from misuse of property facilities</li>
              <li>
                Delays caused by weather, traffic, or unforeseen events
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">10. Cancellation</h2>

            <p className="mt-4 text-stone-300 leading-8">
              Cancellation and refund policies will apply according to the
              booking agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">11. Changes</h2>

            <p className="mt-4 text-stone-300 leading-8">
              We reserve the right to modify these Terms & Conditions at any
              time. Changes become effective immediately upon publication on
              this website.
            </p>
          </section>

        </div>

        <div className="mt-16 rounded-2xl border border-white/10 bg-white/5 p-8">
          <h3 className="text-xl font-semibold">Contact Us</h3>

          <p className="mt-4 text-stone-300">
            If you have any questions regarding these Terms & Conditions,
            please contact us.
          </p>

          <div className="mt-6 space-y-2 text-stone-300">
            <p>
              <strong>SilverRay Villa</strong>
            </p>

            <p>Email: support@example.com</p>

            <p>Phone: +91 XXXXX XXXXX</p>
          </div>
        </div>
      </section>
    </main>
  );
}