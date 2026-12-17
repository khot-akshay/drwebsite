"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

// Check for reduced motion preference
const prefersReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

const testimonials = [
  {
    id: 1,
    name: "Patient Name",
    location: "Pune",
    rating: 5,
    text: "Replace with genuine patient review. Share specific experience about treatment and results.",
  },
  {
    id: 2,
    name: "Patient Name",
    location: "Pune",
    rating: 5,
    text: "Replace with genuine patient review. Share specific experience about treatment and results.",
  },
  {
    id: 3,
    name: "Patient Name",
    location: "Pune",
    rating: 5,
    text: "Replace with genuine patient review. Share specific experience about treatment and results.",
  },
  {
    id: 4,
    name: "Patient Name",
    location: "Pune",
    rating: 5,
    text: "Replace with genuine patient review. Share specific experience about treatment and results.",
  },
  {
    id: 5,
    name: "Patient Name",
    location: "Pune",
    rating: 5,
    text: "Replace with genuine patient review. Share specific experience about treatment and results.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-accent text-accent" : "text-accent/30"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Continuous auto-scroll animation
  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;

    const container = containerRef.current;
    if (!container) return;

    let animationId: number;
    let position = 0;
    const speed = 0.2; // pixels per frame

    const animate = () => {
      position -= speed;
      const cardWidth = container.firstElementChild?.getBoundingClientRect().width || 350;
      const gap = 24; // gap-6 in pixels

      // Reset position for seamless infinite loop
      if (Math.abs(position) >= cardWidth + gap) {
        position = 0;
      }

      container.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <section
      id="testimonials"
      className="bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Patient Testimonials
          </p>
          <h2 className="font-display text-h2 text-secondary">
            What Our Patients Say
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg text-foreground-muted">
            Real experiences and feedback from patients who trust us with their
            skin and hair care.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          role="region"
          aria-label="Patient testimonials carousel"
        >
          {/* Cards Container */}
          <div
            ref={containerRef}
            className="flex gap-6 will-change-transform"
          >
            {/* Render testimonials 4 times for seamless infinite loop */}
            {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => {
              const originalIndex = index % testimonials.length;
              return (
                <div
                  key={`${testimonial.id}-${index}`}
                  className="flex-shrink-0 w-[300px] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="h-full rounded-2xl border border-border/50 bg-surface p-8 shadow-sm">
                    {/* Rating */}
                    <div className="mb-4">
                      <StarRating rating={testimonial.rating} />
                    </div>

                    {/* Quote Icon */}
                    <Quote className="h-8 w-8 text-accent/40 mb-4" aria-hidden="true" />

                    {/* Review Text */}
                    <p className="text-base leading-relaxed text-secondary mb-6">
                      {testimonial.text}
                    </p>

                    {/* Patient Info */}
                    <div className="flex items-center justify-between border-t border-border/50 pt-4">
                      <div>
                        <p className="font-display text-lg font-medium text-secondary">
                          {testimonial.name}
                        </p>
                        {testimonial.location && (
                          <p className="text-sm text-foreground-muted">
                            {testimonial.location}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
