import { MapPin, Phone, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: "Office No. 203, 3rd Floor, Swojas Capital, Above Tata Motors Showroom, Law College Road, Pune – 411038",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 94201 78685",
  },
  {
    icon: Clock,
    label: "Weekday Hours",
    value: "Mon – Fri: 11:30 AM – 2:30 PM",
  },
  {
    icon: Clock,
    label: "Saturday Hours",
    value: "Sat: 11 AM – 2 PM",
  },
];

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:justify-between">
          <div               className="flex items-center"
>
          {/* Brand */}
           <Link
              href="#home"
              className="flex items-center"
              aria-label="The Skin Hair Clinic — back to top"
            >
              <Image
                src="/logo.webp"
                alt="The Skin Hair Clinic logo"
                width={180}
                height={50}
                className="mt-4"
              />
            </Link>
            </div>
          <div>
            {/* <p className="font-display text-2xl font-bold">The Skin Hair Clinic</p> */}
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/70">
              Discover trusted skin, hair and cosmetic care at The Skin Hair Clinic, located on Law College Road, Pune, led by Dr. Anuja Vaidya-Lathi.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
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
              {contactItems.slice(0, 2).map((item) => (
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
              {contactItems.slice(2).map((item) => (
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

        <div className="mt-4 border-t border-white/10 pt-4 text-center text-sm text-secondary-foreground/60">
          © {await CopyrightYear()} The Skin Hair Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
