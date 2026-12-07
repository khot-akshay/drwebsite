"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919420178685?text=Hello%2C%20I%20would%20like%20to%20book%20a%20consultation%20at%20The%20Skin%20Hair%20Clinic%20with%20Dr.%20Anuja%20Vaidya-Lathi.";

const featuredTreatment = {
  number: "01",
  category: "SKIN CARE",
  title: "Skin Treatments",
  description:
    "Personalised care for common skin concerns, including acne, pigmentation, uneven skin tone and skin texture.",
  treatments: [
    "Acne Treatment",
    "Chemical Peels",
    "Pigmentation Treatment",
    "Microdermabrasion",
  ],
  image: "/images/treatments/skin-treatments.webp",
};

const treatmentCategories = [
  {
    number: "02",
    category: "LASER TREATMENTS",
    title: "Laser Treatments",
    description:
      "Explore laser-based procedures for unwanted hair and skin tanning.",
    treatments: ["Laser Hair Reduction", "Laser Detanning"],
    image: "/images/treatments/laser-treatments.webp",
  },
  {
    number: "03",
    category: "HAIR TREATMENTS",
    title: "Hair Treatments",
    description:
      "Dermatological care for hair fall, thinning and scalp-related concerns.",
    treatments: ["PRP", "Mesotherapy", "Hair Fall Treatment"],
    image: "/images/treatments/hair-treatments.webp",
  },
  {
    number: "04",
    category: "AESTHETIC TREATMENTS",
    title: "Aesthetic Treatments",
    description:
      "Aesthetic procedures focused on skin appearance and rejuvenation.",
    treatments: ["Botox", "Medi Facials", "Microneedling"],
    image: "/images/treatments/aesthetic-treatments.webp",
  },
  {
    number: "05",
    category: "SKIN REJUVENATION",
    title: "Skin Rejuvenation",
    description:
      "Procedures focused on skin texture, appearance and rejuvenation.",
    treatments: ["Anti-ageing Treatments", "Scar Revision", "Skin Rejuvenation"],
    image: "/images/treatments/skin-rejuvenation.webp",
  },
];

function TreatmentCard({ category, image }: { category: any; image: string }) {
  return (
    <Link
      href={`#${category.id || category.title.toLowerCase().replace(/\s+/g, "-")}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-primary-light">
        {/* Placeholder for actual image */}
        <div className="absolute inset-0 flex items-center justify-center text-primary-300">
          <span className="text-sm font-medium uppercase tracking-wider">
            {category.title}
          </span>
        </div>
        {/* Uncomment when actual images are available */}
        {/* <Image
          src={image}
          alt={category.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        /> */}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Category number and label */}
        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-xs font-semibold text-accent">
            {category.number}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-foreground-muted">
            / {category.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-medium text-secondary sm:text-xl">
          {category.title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
          {category.description}
        </p>

        {/* Treatments list */}
        <ul className="mt-4 space-y-1.5">
          {category.treatments.map((treatment: string) => (
            <li
              key={treatment}
              className="flex items-center gap-2 text-sm text-foreground-muted"
            >
              <span
                className="h-1 w-1 rounded-full bg-accent"
                aria-hidden="true"
              />
              {treatment}
            </li>
          ))}
        </ul>

        {/* Explore link */}
        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-primary transition-all duration-300 group-hover:gap-3">
          Explore Treatments
          <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}

export default function TreatmentsSection() {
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
      id="treatments"
      ref={sectionRef}
      className={`bg-background py-16 sm:py-20 lg:py-24 transition-opacity duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 text-center sm:mb-16 lg:mb-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
            Personalised Skin & Hair Care
          </p>
          <h2 className="mt-4 font-display text-h2 text-secondary">
            Treatments & Procedures
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-lead text-foreground-muted">
            Thoughtful treatments and advanced dermatological care, tailored to
            your individual skin and hair needs.
          </p>
        </div>

        {/* Featured Treatment - Skin Treatments */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            {/* Image */}
            <div className="lg:w-1/2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-primary-light lg:aspect-[16/10]">
                {/* Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center text-primary-300">
                  <span className="text-sm font-medium uppercase tracking-wider">
                    Skin Treatments
                  </span>
                </div>
                {/* Uncomment when actual image is available */}
                {/* <Image
                  src={featuredTreatment.image}
                  alt={featuredTreatment.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                /> */}
              </div>
            </div>

            {/* Content */}
            <div className="lg:w-1/2 lg:pl-12">
              {/* Category number and label */}
              <div className="mb-4 flex items-baseline gap-2">
                <span className="text-xs font-semibold text-accent">
                  {featuredTreatment.number}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-foreground-muted">
                  / {featuredTreatment.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl font-medium text-secondary sm:text-3xl lg:text-4xl">
                {featuredTreatment.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-base leading-relaxed text-foreground-muted">
                {featuredTreatment.description}
              </p>

              {/* Treatments list */}
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {featuredTreatment.treatments.map((treatment) => (
                  <li
                    key={treatment}
                    className="flex items-center gap-2 text-sm text-foreground-muted"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {treatment}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8">
                <Link
                  href="#skin-treatments"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-all duration-300 hover:gap-3"
                >
                  Explore Skin Treatments
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Treatment Categories Grid */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {treatmentCategories.map((category) => (
              <TreatmentCard
                key={category.title}
                category={category}
                image={category.image}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-sm sm:p-12 lg:p-16">
          <h3 className="font-display text-h2 text-secondary">
            Not sure which treatment is right for you?
          </h3>
          <p className="mt-4 mx-auto max-w-2xl text-lead text-foreground-muted">
            Every skin and hair concern deserves an individual assessment. Book a
            consultation to discuss your needs with Dr. Anuja Vaidya-Lathi.
          </p>
          <div className="mt-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-secondary-foreground shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary-hover hover:shadow-lg"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
