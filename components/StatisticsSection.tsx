"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const statistics = [
  {
    number: "4.9★",
    label: "Average Google Rating",
  },
  {
    number: "32",
    label: "Google Reviews",
  },
  {
    number: "16+",
    label: "Years of Dermatology Experience",
  },
  {
    number: "2L+",
    label: "Patients Listed on Medisage",
  },
];

export default function StatisticsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#29221F] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-8 sm:gap-12 lg:grid-cols-4"
        >
          {statistics.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.12 }}
              className="relative flex flex-col items-center justify-center text-center"
            >
              {/* Vertical divider (not on last item on desktop) */}
              {index < statistics.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.35 + index * 0.12 }}
                  className="absolute right-0 top-1/2 h-16 w-px -translate-y-1/2 bg-[#B69B68]/20 hidden lg:block origin-top"
                />
              )}

              {/* Number */}
              <motion.p
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.25 + index * 0.12 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl text-white"
              >
                {stat.number}
              </motion.p>

              {/* Label */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.45 + index * 0.12 }}
                className="mt-2 text-sm sm:text-base text-white"
              >
                {stat.label}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
