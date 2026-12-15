"use client";

import { useState, useEffect, useRef } from "react";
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [touchStart, setTouchStart] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Determine cards per view based on screen size
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth >= 640) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  // Auto-scroll carousel (respects reduced motion)
  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = testimonials.length - cardsPerView;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, cardsPerView]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (diff > 50) {
      // Swipe left - next
      const maxIndex = testimonials.length - cardsPerView;
      setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    } else if (diff < -50) {
      // Swipe right - previous
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === "ArrowRight") {
      const maxIndex = testimonials.length - cardsPerView;
      setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    }
  };

  // Handle dot click
  const goToSlide = (index: number) => {
    const maxIndex = testimonials.length - cardsPerView;
    setCurrentIndex(Math.min(index, maxIndex));
  };

  // Calculate total slides for pagination
  const totalSlides = testimonials.length - cardsPerView + 1;

  return (
    <section
      id="testimonials"
      className="bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 text-center sm:mb-16">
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
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          tabIndex={0}
          role="region"
          aria-label="Patient testimonials carousel"
        >
          {/* Cards Container */}
          <div
            ref={containerRef}
            className={`flex gap-6 will-change-transform ${
              prefersReducedMotion()
                ? "transition-none"
                : "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            }`}
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
            }}
          >
            {/* Render testimonials twice for infinite loop effect */}
            {[...testimonials, ...testimonials].map((testimonial, index) => {
              const originalIndex = index % testimonials.length;
              return (
                <div
                  key={`${testimonial.id}-${index}`}
                  className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3"
                  style={{ width: `${100 / cardsPerView}%` }}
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

          {/* Pagination Dots */}
          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "bg-accent/40 hover:bg-accent/60"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
