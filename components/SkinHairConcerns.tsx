"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const concerns = [
  {
    id: "acne",
    title: "Acne & Acne Scars",
    description:
      "Care for acne, breakouts, and post-acne scarring with targeted treatments.",
    image: "/images/concerns/acne.webp",
  },
  {
    id: "pigmentation",
    title: "Pigmentation ",
    description:
      "Care for dark spots, melasma, and uneven skin tone with advanced solutions.",
    image: "/images/concerns/pigmentation.webp",
  },
  {
    id: "hair-fall",
    title: "Hair Fall & Hair Thinning",
    description:
      "Dermatological evaluation and care for hair fall and thinning concerns.",
    image: "/images/concerns/hairfall.webp",
  },
  {
    id: "ageing",
    title: "Ageing & Skin Rejuvenation",
    description:
      "Explore treatments focused on skin texture, fine lines, and rejuvenation.",
    image: "/images/concerns/aging.webp",
  },
];

export default function SkinHairConcerns() {
  return (
    <section
      id="concerns"
      className="bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12 text-center sm:mb-16 lg:mb-20"
        >
          <h2 className="mt-4 font-display text-h2 text-secondary">
            What's bothering you?
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-lead text-foreground-muted">
            Every skin and hair concern is unique. Explore how we can help you
            understand your concern and find the right treatment approach.
          </p>
        </motion.div>

        {/* Concern Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {concerns.map((concern, index) => (
            <motion.div
              key={concern.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.12 }}
            >
              <Link
                href={`#${concern.id}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-primary-light">
                  <Image
                    src={concern.image}
                    alt={concern.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-medium text-secondary sm:text-xl">
                    {concern.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">
                    {concern.description}
                  </p>

                  {/* Explore Link */}
                  <div className="mt-5 flex items-center gap-2 text-sm font-medium text-primary transition-all duration-300 group-hover:gap-3">
                    Explore Concern
                    <ArrowRight
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
