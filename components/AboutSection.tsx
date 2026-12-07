import Image from "next/image";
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
      {/* Botanical decorations */}
      <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 opacity-15">
        <Image
          src="/images/about.webp"
          alt="Botanical decoration"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 opacity-15 rotate-180">
        <Image
          src="/images/about.webp"
          alt="Botanical decoration"
          fill
          className="object-contain"
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Left: Doctor's Image */}
          <div className="lg:w-1/2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[3/4] lg:aspect-[4/5]">
              {/* Placeholder for actual image */}
              <div className="absolute inset-0 flex items-center justify-center bg-primary-light">
                <span className="text-sm font-medium uppercase tracking-wider text-primary-300">
                  Dr. Anuja Vaidya-Lathi
                </span>
              </div>
              {/* Uncomment when actual image is available */}
              {/* <Image
                src="/images/about/doctor.webp"
                alt="Dr. Anuja Vaidya-Lathi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              /> */}
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:w-1/2">
            {/* Section Header */}
            <div className="mb-8">
              <p className="text-sm font-medium uppercase tracking-wider text-primary">
                Meet Your Dermatologist
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-secondary">
                Dr. Anuja Vaidya-Lathi
              </h2>
              <p className="mt-4 text-lg text-foreground-muted italic">
                Expertise built on experience. Care guided by understanding.
              </p>
            </div>

            {/* Credentials */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {credentials.map((credential) => (
                <div
                  key={credential.title}
                  className="flex flex-col items-center rounded-xl bg-primary-light p-5 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <credential.icon
                      className="h-6 w-6 text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-sm font-medium text-secondary">
                    {credential.title}
                  </p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-8">
              <p className="text-base leading-relaxed text-foreground-muted">
                Dr. Anuja Vaidya-Lathi is a distinguished dermatologist with over 16
                years of experience in clinical practice and academia. Her expertise
                spans medical, cosmetic, and surgical dermatology, with a special
                focus on evidence-based treatments personalized to each patient's
                unique needs. As a former faculty member, she brings deep knowledge
                and a commitment to staying at the forefront of dermatological
                advancements.
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-white transition-all duration-300 hover:bg-primary/90 hover:shadow-lg"
              >
                Book an Appointment
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
