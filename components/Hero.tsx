"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  Award,
  BadgeCheck,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919876543210?text=Hello%2C%20I%27d%20like%20to%20book%20a%20dermatology%20consultation.";

const navLinks: { label: string; href: string }[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Contact", href: "#contact" },
];

const trustItems = [
  { icon: ShieldCheck, label: "Safe & Trusted" },
  { icon: Award, label: "Expert Care" },
  { icon: BadgeCheck, label: "Proven Results" },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function BotanicalSprig({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 120 160"
      fill="none"
      className={className}
      aria-hidden="true"
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        repeatDelay: 1,
      }}
    >
      <path
        d="M60 150 C58 110 62 70 60 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M60 130 C40 125 25 108 22 85 C45 92 58 110 60 130Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path
        d="M60 130 C80 125 95 108 98 85 C75 92 62 110 60 130Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path
        d="M60 105 C44 100 33 88 31 70 C50 76 59 90 60 105Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M60 105 C76 100 87 88 89 70 C70 76 61 90 60 105Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M60 82 C48 77 41 68 40 54 C54 60 59 70 60 82Z"
        fill="currentColor"
        opacity="0.25"
      />
      <path
        d="M60 82 C72 77 79 68 80 54 C66 60 61 70 60 82Z"
        fill="currentColor"
        opacity="0.25"
      />
      <circle cx="60" cy="18" r="5" fill="currentColor" opacity="0.3" />
    </motion.svg>
  );
}

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden bg-background">
      {/* ---------- Transparent header ---------- */}
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left side: Logo + Navigation */}
          <div className="flex items-center gap-8 xl:gap-12">
            <Link
              href="#home"
              className="flex items-center"
              aria-label="The Skin Hair Clinic — back to top"
            >
              <Image
                src="/logo.webp"
                alt="The Skin Hair Clinic Logo"
                className="mt-12"
                width={180}
                height={50}
              />
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-8 xl:gap-10">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[13px] font-medium tracking-wide text-foreground-muted transition-colors duration-200 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Right side: Mobile toggle + WhatsApp CTA */}
          <div className="flex items-center gap-4">
            {/* Mobile toggle */}
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full p-2.5 text-secondary transition-colors duration-200 hover:bg-primary-light lg:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>

            {/* Desktop: WhatsApp CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book on WhatsApp
            </a>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="border-b border-border bg-surface/95 backdrop-blur-md lg:hidden">
            <nav aria-label="Mobile" className="mx-auto max-w-[1440px] px-5 py-4 sm:px-8">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block border-b border-border/60 py-3 text-sm font-medium text-foreground transition-colors duration-200 last:border-0 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold text-white shadow-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Book on WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ---------- Hero body ---------- */}
      <div className="relative lg:h-[720px] ">
        {/* Full background image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero.webp"
            alt="Woman with naturally glowing skin, eyes gently closed and hand touching her cheek, in soft natural light"
            fill
            priority
            sizes="100vw"
            className=""
          />
          {/* Gradient overlay: light on left for text readability, fades to transparent on right */}
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/20 to-transparent" />
        </motion.div>

        {/* Content overlay */}
        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-center px-5 py-32 sm:px-10 lg:px-14 lg:py-0 xl:px-20 lg:h-full">
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-primary"
          >
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            Healthy Skin. Happy You.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="mt-6 font-display text-h1 font-medium leading-[1.08] text-secondary sm:text-[3rem] lg:text-[3.4rem] xl:text-[4rem]"
          >
            Advanced Dermatology
            <br />
            <em className="font-normal italic text-accent">
              for Timeless Beauty
            </em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.35 }}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-foreground-muted sm:text-base"
          >
            Expert care, personalized treatments and visible results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.45 }}
            className="mt-9"
          >
            <a
              href="#booking"
              className="inline-flex items-center gap-2.5 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-secondary-foreground shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary-hover hover:shadow-lg"
            >
              Book Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {trustItems.map((item, index) => (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.65 + index * 0.12 }}
                className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground-muted"
              >
                {index > 0 && (
                  <span
                    className="mr-2 h-1 w-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
                <item.icon
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                {item.label}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
