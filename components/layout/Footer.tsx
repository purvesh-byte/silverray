"use client"
import { siteConfig } from "@/lib/site";
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

import React from 'react';
import { FaFacebook, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import Link from "next/link";

const Footer: React.FC = () => {
    return (
        <motion.footer
            id="footer"
            className="bg-white text-gray-800 py-12 px-4 sm:px-6 lg:px-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Section: Logo and Description */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold">SilverRay Villa</h2>
                    <p className="text-gray-600">
                        Luxury villa stays in the heart of Lonavala. Experience comfort, privacy and unforgettable mountain escapes.
                    </p>
                </div>

                {/* Center Section: Quick Links */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><Link href="#home" className="hover:text-gray-900 transition-colors">Home</Link></li>
                        <li><Link href="#amenities" className="hover:text-gray-900 transition-colors">Amenities</Link></li>
                        <li><Link href="#gallery" className="hover:text-gray-900 transition-colors">Gallery</Link></li>
                        <li><Link href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</Link></li>
                        <li><Link href="#contact" className="hover:text-gray-900 transition-colors">Contact</Link></li>
                        <li><Link href="#location" className="hover:text-gray-900 transition-colors">Location</Link></li>
                    </ul>
                </div>

                {/* Right Section: Contact and Social Links */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Contact</h3>
                    <ul className="space-y-2">
                        <li className="flex items-center">
                            <Phone className="w-5 h-5 mr-2" />
                           <a
  href={`tel:${siteConfig.phone}`}
  className="hover:text-gray-900 transition-colors"
>
  {siteConfig.phone}
</a>
                        </li>
                        <li className="flex items-center">
                            <Mail className="w-5 h-5 mr-2" />
                            <a href={`mailto:${siteConfig.email}`} className="hover:text-gray-900 transition-colors">
                                {siteConfig.email}
                            </a>
                        </li>
                        <li className="flex items-center">
                            <MapPin className="w-5 h-5 mr-2" />
                            <span>{siteConfig.address}</span>
                        </li>
                    </ul>
                    <div className="flex space-x-4 mt-4">
                        <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors">
                            <FaInstagram className="w-6 h-6" />
                        </a>
                        <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors">
                            <FaFacebook className="w-6 h-6" />
                        </a>
                        <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors">
                            <FaXTwitter className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-12 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
                <p>&copy; 2026 SilverRay Villa. All rights reserved.</p>
                <div className="flex space-x-4 mt-4 md:mt-0">
    <Link
        href="/privacy-policy"
        className="hover:text-gray-900 transition-colors"
    >
        Privacy Policy
    </Link>

    <Link
        href="/terms-and-conditions"
        className="hover:text-gray-900 transition-colors"
    >
        Terms & Conditions
    </Link>
</div>
            </div>
        </motion.footer>
    );
};

export default Footer;