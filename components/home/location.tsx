"use client"
import * as React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site";

const Location = (): React.JSX.Element => {
  const openMapUrl =
  "https://www.google.com/maps/search/?api=1&query=" + siteConfig.latitude + "," + siteConfig.longitude;

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=18.759927,73.396652";
 const embedUrl ="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3777.856920170716!2d73.396652!3d18.759926999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDQ1JzM1LjciTiA3M8KwMjMnNDguMCJF!5e0!3m2!1sen!2sin!4v1783880653037!5m2!1sen!2sin";

  return (
    <motion.section
      id="location"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Left Column: Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Find SilverRay Villa
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Located in the peaceful hills of Lonavala with easy access from Mumbai and Pune.
            </p>
            <div className="mt-10 rounded-2xl border border-gray-200/60 bg-white p-8 shadow-sm">
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-semibold leading-7 text-gray-900">Address</h3>
                  <p className="mt-2 text-gray-700">
                    SilverRay Villa<br />
                    Lonavala, Maharashtra
                  </p>
                </div>
                <div className="border-t border-gray-200"></div>
                <div>
                  <h3 className="text-base font-semibold leading-7 text-gray-900">Distance</h3>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-gray-700">
                    <li>Mumbai – Approx. 90 km</li>
                    <li>Pune – Approx. 65 km</li>
                  </ul>
                </div>
                <div className="border-t border-gray-200"></div>
                <div>
                  <h3 className="text-base font-semibold leading-7 text-gray-900">Nearby Attractions</h3>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-gray-700">
                    <li>Tiger Point</li>
                    <li>Bhushi Dam</li>
                    <li>Pawna Lake</li>
                    <li>Lion&apos;s Point</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
             <a
  href={directionsUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="transform rounded-lg bg-gray-900 px-6 py-3 text-center font-semibold text-white shadow-md transition-transform duration-300 hover:-translate-y-1 hover:bg-gray-800"
>
  Get Directions
</a>

<a
  href={openMapUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="transform rounded-lg border border-gray-300 bg-white px-6 py-3 text-center font-semibold text-gray-800 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:bg-gray-50"
>
  Open in Google Maps
</a>
            </div>
          </motion.div>

          {/* Right Column: Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative h-[500px] overflow-hidden rounded-2xl shadow-xl">
 <iframe
  src={embedUrl}
  className="absolute inset-0 h-full w-full"
  style={{ border: 0 }}
  loading="lazy"
  allowFullScreen
  referrerPolicy="strict-origin-when-cross-origin"
  title="SilverRay Villa Location"
/>
</div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Location;
