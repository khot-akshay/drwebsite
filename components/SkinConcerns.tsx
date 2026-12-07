"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Droplets,
  Sun,
  Scissors,
  Clock,
  Shield,
  Flame,
  ArrowRight,
} from "lucide-react";

const skinConcerns = [
  {
    icon: Droplets,
    label: "Acne & Breakouts",
  },
  {
    icon: Sun,
    label: "Pigmentation",
  },
  {
    icon: Scissors,
    label: "Hair Loss",
  },
  {
    icon: Clock,
    label: "Anti-Ageing",
  },
  {
    icon: Shield,
    label: "Scars & Marks",
  },
  {
    icon: Flame,
    label: "Sensitive Skin",
  },
];

export default function SkinConcerns() {
  const [scrollIndex, setScrollIndex] = useState(0);

  const scrollNext = () => {
    setScrollIndex((prev) => Math.min(prev + 1, skinConcerns.length - 1));
  };

  const scrollPrev = () => {
    setScrollIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section
      id="skin-concerns"
      className="bg-background-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="mb-10 text-center sm:mb-12 lg:mb-14">
          <h2 className="font-display text-h2 text-secondary">
            Discover Your Skin Concern
          </h2>
          <p className="mt-3 text-lead text-foreground-muted">
            Find the right solution for your unique skin needs
          </p>
        </div>

        {/* Horizontal scroll container */}
        <div className="relative">
          {/* Left navigation arrow */}
          <button
            type="button"
            onClick={scrollPrev}
            disabled={scrollIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 -ml-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface border border-border shadow-sm transition-all duration-200 hover:bg-primary-light hover:shadow-md disabled:opacity-30 disabled:cursor-not-allowed sm:-ml-6 sm:h-14 sm:w-14"
            aria-label="Previous concern"
          >
            <ChevronLeft className="h-5 w-5 text-secondary" aria-hidden="true" />
          </button>

          {/* Cards container */}
          <div className="mx-4 sm:mx-8 overflow-hidden">
            <div
              className="flex gap-4 transition-transform duration-500 ease-out sm:gap-6"
              style={{
                transform: `translateX(-${scrollIndex * 100}%)`,
              }}
            >
              {skinConcerns.map((concern) => (
                <div
                  key={concern.label}
                  className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px]"
                >
                  <div className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary-300">
                    {/* Icon */}
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light">
                      <concern.icon
                        className="h-7 w-7 text-primary"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Label */}
                    <h3 className="mt-5 font-display text-lg font-medium text-secondary">
                      {concern.label}
                    </h3>

                    {/* Arrow indicator */}
                    <div className="mt-auto pt-6">
                      <ArrowRight
                        className="h-5 w-5 text-accent transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right navigation arrow */}
          <button
            type="button"
            onClick={scrollNext}
            disabled={scrollIndex === skinConcerns.length - 1}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 -mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface border border-border shadow-sm transition-all duration-200 hover:bg-primary-light hover:shadow-md disabled:opacity-30 disabled:cursor-not-allowed sm:-mr-6 sm:h-14 sm:w-14"
            aria-label="Next concern"
          >
            <ChevronRight className="h-5 w-5 text-secondary" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
