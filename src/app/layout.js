import { Jost } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

export const metadata = {
  title: {
    default: "Filler Masterbatch Machine Manufacturer in India | Xtreme Machines",
    template: "%s | Xtreme Machines",
  },
  description: "Xtreme Machines, New Delhi: manufacturer and exporter of filler masterbatch machines, compounding lines, dispersion kneaders and single shaft shredders. 25 to 1,200 kg/hr lines.",
  icons: { icon: "/favicon.jpeg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jost.variable} data-scroll-behavior="smooth">
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) add attributes to <body> before React loads */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Floating />
      </body>
    </html>
  );
}
