import type { Metadata } from "next";
import { Inter, Archivo } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCallBar } from "@/components/layout/mobile-call-bar";
import { TelSmsFallback } from "@/components/ui/tel-sms-fallback";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mobile Mechanic Toronto | We Come to You Across the GTA",
    template: "%s · Mobile Mechanic Toronto",
  },
  description:
    "Mobile auto repair across Toronto and the GTA. No shop, no tow. We fix your car at your home, work, or roadside. 4.8★ from 200+ reviews. Call (416) 670-4537.",
  keywords: [
    "mobile mechanic Toronto",
    "mobile auto repair",
    "car repair at home Toronto",
    "GTA mechanic",
    "roadside car repair Toronto",
  ],
  openGraph: {
    title: "Mobile Mechanic Toronto | We Come to You",
    description:
      "Mobile auto repair across Toronto and the GTA. No shop, no tow. 4.8★ from 200+ reviews.",
    url: site.url,
    siteName: site.name,
    locale: "en_CA",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${archivo.variable} pb-14 md:pb-0`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MobileCallBar />
        <TelSmsFallback />
      </body>
    </html>
  );
}
