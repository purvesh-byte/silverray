"use client";
import { siteConfig } from "@/lib/site";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { scrollToContact } from "@/lib/scrollToContact";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "Amenities", href: "#amenities" },
  { name: "Gallery", href: "#gallery" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
  { name: "Location", href: "#location" },
  
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("home");

  const toggleButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const menuRef = React.useRef<HTMLElement | null>(null);
  const firstMenuLinkRef = React.useRef<HTMLAnchorElement | null>(null);
  const activeRef = React.useRef(activeSection);

  // refs for each nav item to manage keyboard navigation
  const navItemRefs = React.useRef<Array<HTMLAnchorElement | null>>(Array(navigation.length).fill(null));

  // Header scroll state
  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy using IntersectionObserver (tracks intersection ratios to find the section occupying most of viewport)
  React.useEffect(() => {
    const ids = navigation.map((n) => n.href.replace("#", ""));
    const sections: HTMLElement[] = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const ratioMap = new Map<string, number>();
    sections.forEach((s) => ratioMap.set(s.id, 0));

    const options: IntersectionObserverInit = {
      threshold: Array.from({ length: 21 }, (_, i) => i / 20),
      root: null,
      rootMargin: "-10% 0% -10% 0%",
    };

    let observer: IntersectionObserver | null = new IntersectionObserver((entries) => {
      // update stored ratios
      entries.forEach((entry) => {
        const id = (entry.target as HTMLElement).id;
        ratioMap.set(id, entry.intersectionRatio);
      });

      // pick the id with the largest ratio
      let bestId: string | null = null;
      let bestRatio = 0;
      for (const [id, ratio] of ratioMap.entries()) {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      // If nothing visible, fallback to home when at top
      if (!bestId) {
        bestId = "home";
      }

      if (bestId && bestId !== activeRef.current) {
        activeRef.current = bestId;
        // state update only when changed
        setActiveSection(bestId);
      }
    }, options);

    sections.forEach((s) => observer!.observe(s));

    return () => {
      if (observer) observer.disconnect();
      observer = null;
    };
  }, []);

  // Mobile menu keyboard handling and focus trap
  React.useEffect(() => {
    if (!isOpen) return;

    const prevActive = document.activeElement as HTMLElement | null;
    const toggleBtn = toggleButtonRef.current;
    requestAnimationFrame(() => {
      if (firstMenuLinkRef.current) firstMenuLinkRef.current.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const container = menuRef.current;
        if (!container) return;
        const focusable = Array.from(
          container.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute("disabled"));

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement;
        if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (toggleBtn) toggleBtn.focus();
      if (prevActive) prevActive.focus?.();
    };
  }, [isOpen]);

  // Prevent body scroll when mobile menu open
  React.useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = isOpen ? "hidden" : original;
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  // Smooth scroll handler
  const handleNavClick = React.useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (id !== activeRef.current) {
        activeRef.current = id;
        setActiveSection(id);
      }
    }
  }, []);

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          backgroundColor: isScrolled ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0)",
          backdropFilter: isScrolled ? "blur(18px)" : "blur(0px)",
          borderColor: isScrolled ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0)",
          boxShadow: isScrolled ? "0 10px 40px rgba(0,0,0,0.08)" : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.3 }}
        className="fixed inset-x-0 top-0 z-50 border-b"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <Link href="#home" aria-label="SilverRay Home" className="text-2xl font-semibold tracking-wide">
            <span className={isScrolled ? "text-zinc-900" : "text-white drop-shadow-lg"}>SilverRay</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" role="navigation" className="hidden md:flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-xl">
            {navigation.map((item, idx) => {
              const id = item.href.replace("#", "");
              const active = activeSection === id;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  ref={(el) => { navItemRefs.current[idx] = el; }}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                  onKeyDown={(e) => {
                    // allow Space/Enter handling as well as arrow navigation
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      (e.currentTarget as HTMLAnchorElement).click();
                      return;
                    }
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Home" || e.key === "End") {
                      e.preventDefault();
                      const len = navItemRefs.current.length;
                      if (!len) return;
                      let nextIdx = idx;
                      if (e.key === "ArrowLeft") nextIdx = (idx - 1 + len) % len;
                      if (e.key === "ArrowRight") nextIdx = (idx + 1) % len;
                      if (e.key === "Home") nextIdx = 0;
                      if (e.key === "End") nextIdx = len - 1;
                      navItemRefs.current[nextIdx]?.focus();
                      return;
                    }
                  }}
                  aria-current={active ? "page" : undefined}
                  aria-label={item.name}
                >
                  {active && (
                    <motion.span layoutId="navbar-active" transition={{ type: "spring", stiffness: 400, damping: 35 }} className="absolute inset-0 rounded-full bg-black" aria-hidden />
                  )}

                  <span className={`relative z-10 transition-colors ${active ? "text-white" : isScrolled ? "text-zinc-700 hover:text-black" : "text-white hover:text-white"}`}>
                    {item.name}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button aria-label="Book Now" onClick={scrollToContact}>Book Now</Button>
          </div>

          {/* Mobile Toggle */}
          <button
            ref={toggleButtonRef}
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
          >
            {isOpen ? <X className={isScrolled ? "text-zinc-900" : "text-white"} size={24} /> : <Menu className={isScrolled ? "text-zinc-900" : "text-white"} size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Sheet */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} aria-hidden />

            <motion.aside ref={(el) => { menuRef.current = el as HTMLElement | null; }} role="dialog" aria-modal="true" aria-label="Mobile navigation" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="fixed right-0 top-0 z-50 flex h-full w-80 flex-col bg-white p-6 shadow-2xl md:hidden">
              <div className="mb-10 flex items-center justify-between">
                <span className="text-2xl font-semibold">SilverRay</span>

                <button type="button" aria-label="Close menu" onClick={() => setIsOpen(false)} className="rounded-lg p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900">
                  <X size={22} />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="flex flex-1 flex-col gap-2">
                {navigation.map((item, idx) => {
                  const id = item.href.replace("#", "");
                  const active = activeSection === id;

                  return (
                    <a key={item.name} href={item.href} onClick={(e) => { handleNavClick(e, item.href); setIsOpen(false); }}
                      ref={(el) => {
                        if (idx === 0) firstMenuLinkRef.current = el;
                        navItemRefs.current[idx] = el;
                      }}
                      className={`rounded-xl px-4 py-3 text-lg font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
                        active ? "bg-black text-white" : "text-zinc-700 hover:bg-zinc-100"
                      }`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          (e.currentTarget as HTMLAnchorElement).click();
                          return;
                        }
                        if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Home" || e.key === "End") {
                          e.preventDefault();
                          const len = navItemRefs.current.length;
                          if (!len) return;
                          let nextIdx = idx;
                          if (e.key === "ArrowLeft") nextIdx = (idx - 1 + len) % len;
                          if (e.key === "ArrowRight") nextIdx = (idx + 1) % len;
                          if (e.key === "Home") nextIdx = 0;
                          if (e.key === "End") nextIdx = len - 1;
                          navItemRefs.current[nextIdx]?.focus();
                          return;
                        }
                      }}
                      aria-current={active ? "page" : undefined}
                      aria-label={item.name}
                    >
                      {item.name}
                    </a>
                  );
                })}
              </nav>

              <Button aria-label="Book Now" className="mt-6 w-full" onClick={() => {
                setIsOpen(false);
                scrollToContact();
              }}>
                Book Now
              </Button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
