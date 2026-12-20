"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Droplets, Scissors, Sparkles, ShieldCheck, Sun } from "lucide-react";

const categories = [
  { id: "skin", label: "Skin Treatments", icon: Droplets, image: "/images/treatments/skintriment.webp", alt: "Skin treatment procedures" },
  { id: "hair", label: "Hair Treatments", icon: Scissors, image: "/images/treatments/hairetritment.webp", alt: "Hair treatment procedures" },
  { id: "aesthetic", label: "Aesthetic Procedures", icon: Sparkles, image: "/images/treatments/procedure.webp", alt: "Aesthetic procedures" },
  { id: "advanced", label: "Advanced Dermatology", icon: ShieldCheck, image: "/images/treatments/advanced.webp", alt: "Advanced dermatology treatments" },
];

const treatmentsByCategory = {
  skin: [
    {
      icon: Droplets,
      title: "Chemical Peeling",
      description: "Exfoliation treatment for improved skin texture and tone.",
    },
    {
      icon: ShieldCheck,
      title: "Acne Treatments",
      description: "Effective solutions for acne and active breakouts.",
    },
    {
      icon: Sparkles,
      title: "Skin Rejuvenation",
      description: "Treatments for refreshed, radiant-looking skin.",
    },
    {
      icon: Sun,
      title: "Microdermabrasion",
      description: "Skin polishing treatment for smoother, clearer skin.",
    },
    {
      icon: Droplets,
      title: "Laser Detanning",
      description: "Laser-based treatment for skin tanning concerns.",
    },
  ],
  hair: [
    {
      icon: Scissors,
      title: "Hair Fall Treatment",
      description: "Dermatological care for hair loss and thinning.",
    },
    {
      icon: ShieldCheck,
      title: "Baldness Treatment",
      description: "Advanced treatments for hair loss and baldness.",
    },
    {
      icon: Droplets,
      title: "PRP",
      description: "Platelet-Rich Plasma therapy for hair restoration.",
    },
    {
      icon: Sparkles,
      title: "Mesotherapy",
      description: "Nutrient-rich treatment for hair growth and health.",
    },
    {
      icon: Sun,
      title: "Hair Spa",
      description: "Therapeutic hair spa treatments for scalp health and hair nourishment.",
    },
  ],
  aesthetic: [
    {
      icon: ShieldCheck,
      title: "Botox",
      description: "Anti-wrinkle injections for smoother skin appearance.",
    },
    {
      icon: Sparkles,
      title: "Medi Facials",
      description: "Clinical facials for skin health and radiance.",
    },
    {
      icon: Sun,
      title: "Laser Hair Reduction",
      description: "Long-term hair reduction using advanced laser technology.",
    },
    {
      icon: Droplets,
      title: "Microneedling",
      description: "Collagen induction therapy for skin rejuvenation.",
    },
    {
      icon: Scissors,
      title: "Dermal Fillers",
      description: "Injectable fillers for volume restoration and facial contouring.",
    },
  ],
  advanced: [
    {
      icon: ShieldCheck,
      title: "Scar Revision",
      description: "Treatments to improve the appearance of scars.",
    },
    {
      icon: Sun,
      title: "Skin Biopsy",
      description: "Diagnostic procedure for skin condition evaluation.",
    },
    {
      icon: Scissors,
      title: "Minor Skin Procedures",
      description: "Minor surgical procedures for skin concerns.",
    },
    {
      icon: Droplets,
      title: "Pediatric Dermatology",
      description: "Specialized dermatological care for children.",
    },
    {
      icon: Sparkles,
      title: "Mole Removal",
      description: "Safe removal of moles and skin tags for aesthetic and medical reasons.",
    },
  ],
};

export default function TreatmentsSection() {
  const [activeCategory, setActiveCategory] = useState("skin");

  return (
    <section
      id="treatments"
      className="bg-[#DCE5D7] py-16 sm:py-20 lg:py-24 relative overflow-hidden"
    >
      {/* Botanical decorations */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 1,
        }}
        className="absolute top-0 left-0 w-32 h-32 sm:w-48 sm:h-48 opacity-20"
      >
        <svg viewBox="0 0 100 100" fill="none" className="text-[#4D5A35]">
          <path
            d="M50 100 C48 60 52 20 50 10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M50 80 C30 75 15 58 12 35 C35 42 48 60 50 80Z"
            fill="currentColor"
            opacity="0.4"
          />
          <path
            d="M50 80 C70 75 85 58 88 35 C65 42 52 60 50 80Z"
            fill="currentColor"
            opacity="0.4"
          />
        </svg>
      </motion.div>
      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 1,
        }}
        className="absolute bottom-0 right-0 w-32 h-32 sm:w-48 sm:h-48 opacity-20 rotate-180"
      >
        <svg viewBox="0 0 100 100" fill="none" className="text-[#4D5A35]">
          <path
            d="M50 100 C48 60 52 20 50 10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M50 80 C30 75 15 58 12 35 C35 42 48 60 50 80Z"
            fill="currentColor"
            opacity="0.4"
          />
          <path
            d="M50 80 C70 75 85 58 88 35 C65 42 52 60 50 80Z"
            fill="currentColor"
            opacity="0.4"
          />
        </svg>
      </motion.div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-10 text-center sm:mb-12 lg:mb-16"
        >
          <h2 className="mt-4 font-display text-h2 text-[#252F1D]">
Dermatology Treatments & Procedures in Pune       </h2>
          <p className="mt-4 mx-auto max-w-2xl text-lead text-[#727263]">
Explore expert skin, hair and aesthetic treatments in Pune <br/> for healthier-looking skin and hair.          </p>
        </motion.div>

        {/* Category Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          className="mb-12 flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className={`flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-[#4D5A35] text-white shadow-md"
                  : "bg-[#FFFDF8] text-[#252F1D] border border-[#DCE5D7]/50 hover:border-[#4D5A35]/50"
              }`}
            >
              <category.icon className="h-4 w-4" aria-hidden="true" />
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Main Content: Image + Treatment List */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
          {/* Left: Image with Overlay */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="lg:w-1/2"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/4] lg:aspect-[12/10]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={categories.find((c) => c.id === activeCategory)?.image || "/images/treatments/skintriment.webp"}
                    alt={categories.find((c) => c.id === activeCategory)?.alt || "Treatment image"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right: Treatment List */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
            className="lg:w-1/2"
          >
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {treatmentsByCategory[activeCategory as keyof typeof treatmentsByCategory]?.map(
                (treatment, index) => (
                  <motion.div
                    key={treatment.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.1 }}
                  >
                    <Link
                      href={`#${treatment.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="group flex items-start gap-4 rounded-xl border border-[#DCE5D7]/30 bg-[#FFFDF8] p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#B69B68]/50 hover:-translate-y-0.5"
                    >
                      {/* Icon */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#DCE5D7]/20">
                        <treatment.icon
                          className="h-6 w-6 text-[#4D5A35]"
                          aria-hidden="true"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="font-display text-base font-medium text-[#252F1D] sm:text-lg">
                          {treatment.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#727263]">
                          {treatment.description}
                        </p>
                      </div>

                      {/* Arrow */}
                      <ArrowRight
                        className="mt-1 h-5 w-5 text-[#B69B68] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                )
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
