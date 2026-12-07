import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: "123 Skin Care Avenue, Medical District",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 12345 67890",
  },
  {
    icon: Mail,
    label: "Email",
    value: "care@skinexpert.example",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Sat: 9:00 AM – 7:00 PM",
  },
];

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-display text-2xl font-bold">The Skin Hair Clinic</p>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/70">
              Expert dermatology care by Dr. Anuja Vaidya-Lathi — personalized
              treatments for your unique skin and hair concerns.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {["Home", "About", "Services", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-secondary-foreground/70 transition-colors duration-200 hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {contactItems.slice(0, 3).map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <item.icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary-400"
                    aria-hidden="true"
                  />
                  <span className="text-secondary-foreground/70">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              Clinic Hours
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {contactItems.slice(3).map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <item.icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary-400"
                    aria-hidden="true"
                  />
                  <span className="text-secondary-foreground/70">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-secondary-foreground/60">
          © {await CopyrightYear()} The Skin Hair Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
