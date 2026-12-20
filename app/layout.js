import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

// export const metadata = {
//   title: {
//     default: "Dermatologist in Pune for Healthy Skin & Hair | The Skin Hair Clinic",
//     template: "%s | The Skin Hair Clinic",
//   },
//   description:
//     "Discover personalised skin and hair care from Dr. Anuja Vaidya-Lathi at The Skin Hair Clinic, Pune. Expert dermatology treatments for acne, pigmentation, hair fall and cosmetic concerns.",

// };

export const metadata = {
  metadataBase: new URL("https://YOUR-DOCTOR-WEBSITE-DOMAIN.com"),

  title:
    "Dermatologist in Pune | Dr. Anuja Vaidya-Lathi – The Skin Hair Clinic",

  description:
    "Looking for a dermatologist in Pune? Dr. Anuja Vaidya-Lathi offers personalised skin, hair and cosmetic dermatology care at The Skin Hair Clinic.",

 

keywords: [
  // Main dermatologist keywords
  "dermatologist in Pune",
  "top dermatologist in Pune",
  "best dermatologist in Pune",
  "leading dermatologist in Pune",
  "trusted dermatologist in Pune",
  "experienced dermatologist in Pune",
  "renowned dermatologist in Pune",
  "skin specialist in Pune",
  "top skin specialist in Pune",
  "best skin specialist in Pune",
  "best skin doctor in Pune",
  "top cosmetologist in Pune",
  "cosmetic dermatologist in Pune",

  // Near me keywords
  "dermatologist near me",
  "best dermatologist near me",
  "top dermatologist near me",
  "trusted dermatologist near me",
  "skin specialist near me",
  "best skin specialist near me",
  "skin doctor near me",
  "skin clinic near me",
  "dermatology clinic near me",
  "cosmetic dermatologist near me",
  "hair specialist near me",

  // Law College Road
  "dermatologist in Law College Road Pune",
  "best dermatologist near Law College Road Pune",
  "top dermatologist near Law College Road Pune",
  "trusted dermatologist near Law College Road Pune",
  "skin specialist in Law College Road Pune",
  "best skin specialist near Law College Road Pune",
  "skin clinic in Law College Road Pune",

  // Deccan Gymkhana
  "dermatologist near Deccan Gymkhana Pune",
  "best dermatologist near Deccan Gymkhana Pune",
  "top dermatologist near Deccan Gymkhana Pune",
  "trusted dermatologist near Deccan Gymkhana Pune",
  "best skin specialist near Deccan Gymkhana Pune",
  "top skin doctor near Deccan Gymkhana Pune",

  // Erandwane
  "dermatologist near Erandwane Pune",
  "best dermatologist near Erandwane Pune",
  "top dermatologist near Erandwane Pune",
  "trusted dermatologist near Erandwane Pune",
  "best skin specialist near Erandwane Pune",
  "top skin doctor near Erandwane Pune",

  // Prabhat Road
  "dermatologist near Prabhat Road Pune",
  "best dermatologist near Prabhat Road Pune",
  "top dermatologist near Prabhat Road Pune",
  "trusted dermatologist near Prabhat Road Pune",
  "best skin specialist near Prabhat Road Pune",
  "top skin doctor near Prabhat Road Pune",

  // FC Road
  "dermatologist near FC Road Pune",
  "best dermatologist near FC Road Pune",
  "top dermatologist near FC Road Pune",
  "trusted dermatologist near FC Road Pune",
  "best skin specialist near FC Road Pune",
  "top skin doctor near FC Road Pune",

  // Nal Stop
  "dermatologist near Nal Stop Pune",
  "best dermatologist near Nal Stop Pune",
  "top dermatologist near Nal Stop Pune",
  "trusted dermatologist near Nal Stop Pune",
  "skin specialist near Nal Stop Pune",
  "best skin specialist near Nal Stop Pune",
  "skin clinic near Nal Stop Pune",

  // Paud Road
  "dermatologist near Paud Road Pune",
  "best dermatologist near Paud Road Pune",
  "top dermatologist near Paud Road Pune",
  "trusted dermatologist near Paud Road Pune",
  "skin specialist near Paud Road Pune",
  "best skin specialist near Paud Road Pune",
  "skin clinic near Paud Road Pune",

  // Paud Phata
  "dermatologist near Paud Phata Pune",
  "best dermatologist near Paud Phata Pune",
  "top dermatologist near Paud Phata Pune",
  "trusted dermatologist near Paud Phata Pune",
  "skin specialist near Paud Phata Pune",
  "best skin specialist near Paud Phata Pune",
  "skin clinic near Paud Phata Pune",

  // Kothrud
  "dermatologist in Kothrud Pune",
  "best dermatologist near Kothrud Pune",
  "top dermatologist near Kothrud Pune",
  "trusted dermatologist near Kothrud Pune",
  "skin specialist in Kothrud Pune",
  "best skin specialist near Kothrud Pune",
  "skin doctor near Kothrud Pune",
  "skin clinic near Kothrud Pune",

  // JM Road
  "dermatologist near JM Road Pune",
  "best dermatologist near JM Road Pune",
  "top dermatologist near JM Road Pune",
  "trusted dermatologist near JM Road Pune",
  "skin specialist near JM Road Pune",
  "best skin specialist near JM Road Pune",
  "skin clinic near JM Road Pune",

  // Shivajinagar
  "dermatologist near Shivajinagar Pune",
  "best dermatologist near Shivajinagar Pune",
  "top dermatologist near Shivajinagar Pune",
  "trusted dermatologist near Shivajinagar Pune",
  "skin specialist near Shivajinagar Pune",
  "best skin specialist near Shivajinagar Pune",

  // Model Colony
  "dermatologist near Model Colony Pune",
  "best dermatologist near Model Colony Pune",
  "top dermatologist near Model Colony Pune",
  "trusted dermatologist near Model Colony Pune",
  "skin specialist near Model Colony Pune",
  "best skin specialist near Model Colony Pune",

  // Doctor and clinic
  "Dr Anuja Vaidya-Lathi",
  "Dr Anuja Vaidya dermatologist",
  "Dr Anuja Vaidya Lathi dermatologist",
  "The Skin Hair Clinic Pune",
  "skin and hair clinic in Pune",
  "dermatology clinic in Pune",
  "dermatologist and cosmetologist in Pune",

  // Skin treatments
  "acne treatment in Pune",
  "acne scar treatment in Pune",
  "pigmentation treatment in Pune",
  "melasma treatment in Pune",
  "chemical peeling in Pune",
  "microdermabrasion in Pune",
  "skin rejuvenation in Pune",
  "laser detanning treatment in Pune",
  "scar revision treatment in Pune",

  // Hair treatments
  "hair fall treatment in Pune",
  "hair loss treatment in Pune",
  "baldness treatment in Pune",
  "PRP hair treatment in Pune",
  "mesotherapy in Pune",

  // Cosmetic and aesthetic treatments
  "aesthetic treatments in Pune",
  "laser hair reduction in Pune",
  "microneedling in Pune",
  "Botox treatment in Pune",
  "medi facial in Pune",
  "pediatric dermatologist in Pune",
  "pediatric skin specialist in Pune"
],



  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Dr. Anuja Vaidya-Lathi | Dermatologist in Pune",
    description:
      "Discover personalised skin, hair and aesthetic dermatology care at The Skin Hair Clinic, Pune.",
    url: "https://YOUR-DOCTOR-WEBSITE-DOMAIN.com",
    siteName: "The Skin Hair Clinic",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Skin Hair Clinic – Dr. Anuja Vaidya-Lathi, Dermatologist in Pune",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Dr. Anuja Vaidya-Lathi | Dermatologist in Pune",
    description:
      "Personalised skin, hair and cosmetic dermatology care at The Skin Hair Clinic, Pune.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  category: "Healthcare",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
