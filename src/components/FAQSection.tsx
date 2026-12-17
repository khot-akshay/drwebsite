"use client";

import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import FAQAccordion from "./FAQAccordion";

const faqs = [
  {
    question: "Who is the best dermatologist in Pune for skin and hair concerns?",
    answer:
      "Dr. Anuja Vaidya-Lathi is a dermatologist and cosmetologist in Pune with qualifications including MBBS, MD Dermatology and DDV. She provides consultations for a range of skin and hair concerns at The Skin Hair Clinic.",
  },
  {
    question: "What skin conditions does Dr. Anuja Vaidya-Lathi treat?",
    answer:
      "The clinic offers consultations for acne, pigmentation, fungal skin infections, skin allergies, ageing concerns and other adult and pediatric skin conditions.",
  },
  {
    question: "Do you provide acne and pimple treatment in Pune?",
    answer:
      "Yes. The clinic provides consultations and treatment options for acne, pimples and related skin concerns. Treatment recommendations depend on the individual's skin condition.",
  },
  {
    question: "Is hair fall treatment available at The Skin Hair Clinic?",
    answer:
      "Yes. The clinic provides consultations for hair fall, hair thinning and baldness. The appropriate treatment depends on the cause and severity of the hair concern.",
  },
  {
    question: "What cosmetic dermatology treatments are available?",
    answer:
      "Treatments and procedures include chemical peels, laser hair reduction, microneedling, medi facials, Botox, microdermabrasion, PRP, mesotherapy and skin rejuvenation.",
  },
  {
    question: "Does the clinic provide dermatology treatment for children?",
    answer:
      "Yes. The clinic provides consultations for pediatric skin conditions as well as adult dermatological concerns.",
  },
  {
    question: "Do I need an appointment before visiting the clinic?",
    answer:
      "Yes. In-clinic consultations are available by prior appointment only. Please call +91 94201 78685 before visiting.",
  },
  {
    question: "Are online dermatologist consultations available?",
    answer:
      "Yes. Online consultations are available. Please contact the clinic to enquire about scheduling an online consultation.",
  },
  {
    question: "Where is The Skin Hair Clinic located in Pune?",
    answer:
      "The Skin Hair Clinic is located at Office No. 203, 3rd Floor, Swojas Capital, Above Tata Motors Showroom, Law College Road, Pune – 411038.",
  },
  {
    question: "How can I book an appointment with Dr. Anuja Vaidya-Lathi?",
    answer:
      "You can contact The Skin Hair Clinic at +91 94201 78685 to enquire about consultation availability and book an appointment.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="bg-primary-light py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#4D5A35]">
              <span className="h-px w-10 bg-[#B69B68]" aria-hidden="true" />
              Have questions?
            </p>

            <h2 className="mt-5 font-display text-h2 text-[#252F1D]">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#727263] sm:text-lg">
              Find answers to common questions about skin and hair treatments,
              consultations and appointments at The Skin Hair Clinic, Pune.
            </p>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#727263]/80 sm:text-base">
              As a dermatologist in Pune, Dr. Anuja Vaidya-Lathi provides
              consultations for acne treatment in Pune, hair fall treatment in
              Pune and a wide range of other skin and hair concerns.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
          >
            <FAQAccordion faqs={faqs} />

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
              className="mt-10 flex flex-col gap-5 border-t border-[#D8D0C0]/70 pt-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="font-display text-2xl text-[#252F1D]">
                Still have questions?
              </p>

              <a
                href="tel:+919420178685"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-[#4D5A35]"
              >
                <span className="border-b border-[#B69B68]/70 pb-1 transition-colors duration-300 group-hover:border-[#4D5A35]">
                  Call for Appointment
                </span>
                <span className="font-medium text-[#727263]">
                  +91 94201 78685
                </span>
                <Phone
                  className="h-4 w-4 text-[#B69B68] transition-colors duration-300 group-hover:text-[#4D5A35]"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
