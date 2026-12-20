"use client";

import { motion } from "framer-motion";
import { Layers, UserRound, Sparkles, HeartHandshake } from "lucide-react";

const features = [
  {
    number: "01",
    icon: Layers,
    title: "Skin & Hair Expertise",
    description: "Care for a wide range of skin, hair and scalp concerns.",
  },
  {
    number: "02",
    icon: UserRound,
    title: "Skin & Hair Solutions ",
    description: "Treatments tailored to your individual skin and hair needs.",
  },
  {
    number: "03",
    icon: Sparkles,
    title:"Skin Procedures",
    description: "Medical, cosmetic and aesthetic care.",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Patient-Centred Care",
    description: "Thoughtful guidance from consultation to follow-up.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#DCE5D7] py-20 sm:py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Botanical decoration - top left */}
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 1,
        }}
        className="absolute top-0 left-0 w-48 h-48 sm:w-64 sm:h-64 opacity-10 pointer-events-none z-0"
      >
        <svg
          viewBox="0 0 256 256"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path
            d="M128 0C57.3 0 0 57.3 0 128s57.3 128 128 128 128-57.3 128-128S198.7 0 128 0z"
            fill="currentColor"
            className="text-primary/20"
          />
          <path
            d="M128 32c-53 0-96 43-96 96s43 96 96 96 96-43 96-96-43-96-96-96z"
            fill="currentColor"
            className="text-primary/10"
          />
        </svg>
      </motion.div>

      {/* Botanical decoration - bottom right */}
      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 1,
        }}
        className="absolute bottom-0 right-0 w-48 h-48 sm:w-64 sm:h-64 opacity-10 pointer-events-none z-0"
      >
        <svg
          viewBox="0 0 256 256"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path
            d="M256 256C256 114.6 141.4 0 0 0v256h256z"
            fill="currentColor"
            className="text-primary/20"
          />
          <path
            d="M256 256C256 169.1 184.9 98 98 98v158h158z"
            fill="currentColor"
            className="text-primary/10"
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
          className="text-center mb-16 sm:mb-20"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Our Approach
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-secondary leading-tight mb-4">
            Why Choose The Skin Hair Clinic in Pune?
          </h2>
          <p className="text-base sm:text-lg text-foreground-muted max-w-2xl mx-auto">
            Experience personalised dermatology care focused on your skin, hair and individual treatment needs.
          </p>
        </motion.div>

        {/* Feature Columns */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:grid sm:grid-cols-2 lg:grid lg:grid-cols-4 gap-8 sm:gap-12 relative"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.12 }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center text-center relative rounded-2xl border border-border/50 bg-surface p-8"
            >
              {/* Icon background */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.18 + index * 0.12 }}
                className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-primary-light/30 mb-6"
              >
                <feature.icon
                  className="h-10 w-10 sm:h-12 sm:w-12 text-secondary"
                  aria-hidden="true"
                />
              </motion.div>

              {/* Number */}
              {/* <p className="text-sm font-medium text-accent mb-3 tracking-wider">
                {feature.number}
              </p> */}

              {/* Decorative line */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.28 + index * 0.12 }}
                className="w-12 h-px bg-accent/40 mb-4 origin-center"
              ></motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.35 + index * 0.12 }}
                className="font-display text-xl sm:text-2xl text-secondary mb-3"
              >
                {feature.title}
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 + index * 0.12 }}
                className="text-sm sm:text-base text-foreground-muted leading-relaxed"
              >
                {feature.description}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
