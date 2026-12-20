"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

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
  {
    id: 6,
    name: "Patient Name",
    location: "Pune",
    rating: 5,
    text: "Replace with genuine patient review. Share specific experience about treatment and results.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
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
  const positionRef = useRef(0);
  const animationRef = useRef<number | null>(null);

  // Continuous auto-scroll animation
  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;

    const container = containerRef.current;
    if (!container) return;

    const speed = 0.2; // pixels per frame

    const animate = () => {
      positionRef.current -= speed;
      const cardWidth = container.firstElementChild?.getBoundingClientRect().width || 350;
      const gap = 24; // gap-6 in pixels

      // Reset position for seamless infinite loop
      if (Math.abs(positionRef.current) >= cardWidth + gap) {
        positionRef.current = 0;
      }

      container.style.transform = `translateX(${positionRef.current}px)`;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused]);

  const handlePrev = () => {
    const container = containerRef.current;
    if (!container) return;
    
    // Cancel current animation frame
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    
    const cardWidth = container.firstElementChild?.getBoundingClientRect().width || 350;
    const gap = 24;
    const singleSetWidth = (cardWidth + gap) * testimonials.length;
    
    let newPosition = positionRef.current + cardWidth + gap;
    
    // Wrap around for infinite loop - jump back one full set
    if (newPosition > 0) {
      newPosition = -singleSetWidth + (cardWidth + gap);
    }
    
    positionRef.current = newPosition;
    container.style.transform = `translateX(${newPosition}px)`;
    
    // Pause auto-scroll temporarily
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 3000);
  };

  const handleNext = () => {
    const container = containerRef.current;
    if (!container) return;
    
    // Cancel current animation frame
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    
    const cardWidth = container.firstElementChild?.getBoundingClientRect().width || 350;
    const gap = 24;
    const singleSetWidth = (cardWidth + gap) * testimonials.length;
    
    let newPosition = positionRef.current - cardWidth - gap;
    
    // Wrap around for infinite loop - jump forward one full set
    if (Math.abs(newPosition) >= singleSetWidth) {
      newPosition = 0;
    }
    
    positionRef.current = newPosition;
    container.style.transform = `translateX(${newPosition}px)`;
    
    // Pause auto-scroll temporarily
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 3000);
  };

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
            Patient Reviews
          </p>
          <h2 className="font-display text-h2 text-secondary">
            What Our Patients Say
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg text-foreground-muted">
            Read patient experiences and feedback about skin, hair and dermatology care at The Skin Hair Clinic, Pune.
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

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-primary bg-surface text-primary transition-all duration-200 hover:bg-primary hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-primary bg-surface text-primary transition-all duration-200 hover:bg-primary hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
