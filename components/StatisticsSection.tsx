"use client";

import { useEffect, useRef, useState } from "react";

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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`bg-[#29221F] py-12 sm:py-16 lg:py-20 transition-opacity duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:grid-cols-4">
          {statistics.map((stat, index) => (
            <div
              key={stat.label}
              className="relative flex flex-col items-center justify-center text-center"
            >
              {/* Vertical divider (not on last item on desktop) */}
              {index < statistics.length - 1 && (
                <div className="absolute right-0 top-1/2 h-16 w-px -translate-y-1/2 bg-[#B69B68]/20 hidden lg:block" />
              )}

              {/* Number */}
              <p className="font-display text-4xl sm:text-5xl lg:text-6xl text-white">
                {stat.number}
              </p>

              {/* Label */}
              <p className="mt-2 text-sm sm:text-base text-white">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
