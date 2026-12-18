import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: `${SITE.brandName} | ${SITE.tagline}`,
    template: `%s | ${SITE.brandName}`,
  },
  description:
    "Fractional, embedded technology leadership for professional-services firms and PE-backed or family-office holding companies.",
  openGraph: {
    type: "website",
    siteName: SITE.brandName,
    title: `${SITE.brandName} | ${SITE.tagline}`,
    description:
      "Fractional, embedded technology leadership for professional-services firms and PE-backed or family-office holding companies.",
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: `${SITE.brandName} | ${SITE.tagline}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
