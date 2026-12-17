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

export const metadata = {
  title: {
    default: "Dermatologist in Pune for Healthy Skin & Hair | The Skin Hair Clinic",
    template: "%s | The Skin Hair Clinic",
  },
  description:
    "Discover personalised skin and hair care from Dr. Anuja Vaidya-Lathi at The Skin Hair Clinic, Pune. Expert dermatology treatments for acne, pigmentation, hair fall and cosmetic concerns.",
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
