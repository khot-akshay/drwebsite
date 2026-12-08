import { Layers, UserRound, Sparkles, HeartHandshake } from "lucide-react";

const features = [
  {
    number: "01",
    icon: Layers,
    title: "Comprehensive Skin & Hair Care",
    description: "Care for a wide range of skin and hair concerns.",
  },
  {
    number: "02",
    icon: UserRound,
    title: "Personalised Treatment",
    description: "Treatment plans tailored to individual skin and hair needs.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Advanced Procedures",
    description: "Medical, aesthetic and dermatological procedures.",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Patient-Centred Care",
    description: "Thoughtful attention from consultation to follow-up.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#DCE5D7] py-20 sm:py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Botanical decoration - top left */}
      <div className="absolute top-0 left-0 w-48 h-48 sm:w-64 sm:h-64 opacity-10 pointer-events-none z-0">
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
      </div>

      {/* Botanical decoration - bottom right */}
      <div className="absolute bottom-0 right-0 w-48 h-48 sm:w-64 sm:h-64 opacity-10 pointer-events-none z-0">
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
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Our Approach
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-secondary leading-tight mb-4">
            Why Choose The Skin Hair Clinic?
          </h2>
          <p className="text-base sm:text-lg text-foreground-muted max-w-2xl mx-auto">
            Personalised attention, experienced expertise and care that puts your
            needs first.
          </p>
        </div>

        {/* Feature Columns */}
        <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid lg:grid-cols-4 gap-8 sm:gap-12 relative">
          {features.map((feature, index) => (
            <div
              key={feature.number}
              className="flex flex-col items-center text-center relative"
            >
              {/* Champagne vertical divider - between columns on desktop */}
              {index < features.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-accent/40"></div>
              )}

              {/* Icon background */}
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-primary-light/30 mb-6">
                <feature.icon
                  className="h-10 w-10 sm:h-12 sm:w-12 text-secondary"
                  aria-hidden="true"
                />
              </div>

              {/* Number */}
              <p className="text-sm font-medium text-accent mb-3 tracking-wider">
                {feature.number}
              </p>

              {/* Decorative line */}
              <div className="w-12 h-px bg-accent/40 mb-4"></div>

              {/* Title */}
              <h3 className="font-display text-xl sm:text-2xl text-secondary mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-foreground-muted leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
