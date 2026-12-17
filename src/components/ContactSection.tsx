"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Navigation, Flower2 } from "lucide-react";

const CLINIC_ADDRESS =
  "Office No. 203, 3rd Floor, Swojas Capital, Above Tata Motors Showroom, Law College Road, Pune – 411038";
const APPOINTMENT_PHONE = "+91 94201 78685";
const CLINIC_CONTACT = "+91 87885 65458";
const WHATSAPP_URL =
  "https://wa.me/919420178685?text=Hello%2C%20I%27d%20like%20to%20book%20a%20dermatology%20consultation.";
const GOOGLE_MAPS_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=Swojas+Capital+Law+College+Road+Pune+411038";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Clinic Information */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="space-y-10"
          >
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            >
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                Get in Touch
              </p>
              <h2 className="mt-5 font-display text-h2 text-secondary">
                Book Your Dermatology Consultation in Pune
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
                Looking for a dermatologist in Pune? Connect with Dr. Anuja
                Vaidya-Lathi at The Skin Hair Clinic for consultations related
                to skin, hair and cosmetic dermatology.
              </p>
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              className="flex items-start gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-light/30">
                <MapPin className="h-6 w-6 text-secondary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-secondary">Address</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {CLINIC_ADDRESS}
                </p>
                <a
                  href={GOOGLE_MAPS_DIRECTIONS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-hover"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </motion.div>

            {/* Phone Numbers */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-light/30">
                  <Phone className="h-6 w-6 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary">
                    Appointment Booking
                  </p>
                  <a
                    href={`tel:${APPOINTMENT_PHONE.replace(/\s/g, "")}`}
                    className="mt-2 block text-base font-medium text-primary transition-colors duration-200 hover:text-primary-hover"
                  >
                    {APPOINTMENT_PHONE}
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.38 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-light/30">
                  <Phone className="h-6 w-6 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary">
                    Clinic Contact
                  </p>
                  <a
                    href={`tel:${CLINIC_CONTACT.replace(/\s/g, "")}`}
                    className="mt-2 block text-base font-medium text-primary transition-colors duration-200 hover:text-primary-hover"
                  >
                    {CLINIC_CONTACT}
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Appointment Notice */}
            {/* <div className="rounded-xl border border-accent/20 bg-surface-muted/50 p-6">
              <p className="text-sm leading-relaxed text-foreground-muted">
                <span className="font-medium text-secondary">
                  In-clinic consultations are available by prior appointment
                  only.
                </span>{" "}
                Please call before visiting. Online consultations are also
                available.
              </p>
            </div> */}

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25d366] px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md"
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                Book via WhatsApp
              </motion.a>
              <motion.a
                href={`tel:${APPOINTMENT_PHONE.replace(/\s/g, "")}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-primary px-7 py-4 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call for Appointment
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right: Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="relative min-h-[350px] overflow-hidden rounded-2xl border border-border lg:min-h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.2385673849!2d73.8427!3d18.5145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9d2d2d2d2d2%3A0x1d2d2d2d2d2d2d2d!2sSwojas%20Capital%2C%20Law%20College%20Road%2C%20Pune!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Skin Hair Clinic Location Map - Dermatologist near Law College Road, Pune"
              className="absolute inset-0"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
