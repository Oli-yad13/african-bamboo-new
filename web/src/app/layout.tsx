import type { Metadata, Viewport } from "next";
import { Hedvig_Letters_Serif, IBM_Plex_Mono, Playpen_Sans, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content/site";

const text = Schibsted_Grotesk({ variable: "--font-text", subsets: ["latin"] });
const display = Hedvig_Letters_Serif({ variable: "--font-display", subsets: ["latin"], axes: ["opsz"] });
const note = Playpen_Sans({ variable: "--font-note", subsets: ["latin"] });
/* Registry fields on the credit certificates: the typewriter of a carbon ledger. */
const mono = IBM_Plex_Mono({ variable: "--font-mono-face", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: nature-based economies in the Eastern Afromontane Arc`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  icons: { icon: "/brand/ab-mark.svg" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/photos/bamboo-transport.webp", width: 2400, height: 1578 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable} ${note.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="link sr-only bg-paper px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
