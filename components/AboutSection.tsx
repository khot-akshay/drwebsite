"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Trophy, Users, ArrowRight } from "lucide-react";

const credentials = [
  {
    icon: GraduationCap,
    title: "MBBS, MD Dermatology, DDV",
  },
  {
    icon: Trophy,
    title: "16+ Years of Experience",
  },
  {
    icon: Users,
    title: "8 Years as Faculty",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-background py-16 sm:py-20 lg:py-24 relative overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Left: Doctor's Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:w-1/2"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-[10/10]">
              <Image
                src="/images/about.webp"
                alt="Dr. Anuja Vaidya-Lathi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
            className="lg:w-1/2"
          >
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              className="mb-8"
            >
              <p className="text-sm font-medium uppercase tracking-wider text-primary">
                Meet Your Dermatologist
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-secondary">
                Dr. Anuja Vaidya-Lathi
              </h2>
              <p className="mt-4 text-lg text-foreground-muted italic">
                Expertise built on experience. Care guided by understanding.
              </p>
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {credentials.map((credential, index) => (
                <motion.div
                  key={credential.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 + index * 0.12 }}
                  className="flex flex-col items-center rounded-xl bg-primary-light p-5 text-center"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 + index * 0.12 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10"
                  >
                    <credential.icon
                      className="h-6 w-6 text-primary"
                      aria-hidden="true"
                    />
                  </motion.div>
                  <p className="mt-3 text-sm font-medium text-secondary">
                    {credential.title}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
              className="mb-8"
            >
              <p className="text-base leading-relaxed text-foreground-muted">
                Dr. Anuja Vaidya-Lathi is a distinguished dermatologist with over 16
                years of experience in clinical practice and academia. Her expertise
                spans medical, cosmetic, and surgical dermatology, with a special
                focus on evidence-based treatments personalized to each patient's
                unique needs. As a former faculty member, she brings deep knowledge
                and a commitment to staying at the forefront of dermatological
                advancements.
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.6 }}
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-white transition-all duration-300 hover:bg-primary/90 hover:shadow-lg"
              >
                Book an Appointment
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
