import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });
const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "IHS 59 — Discovery Prototype", template: "%s · IHS 59" },
  description: "A discovery prototype for the 59th International Horn Symposium.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "IHS 59 — Discovery Prototype",
    description: "A visual direction for the 59th International Horn Symposium.",
    type: "website",
    images: [{ url: "/og.png", width: 1729, height: 910, alt: "IHS 59 International Horn Symposium discovery prototype" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IHS 59 — Discovery Prototype",
    description: "A visual direction for the 59th International Horn Symposium.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${serif.variable} ${sans.variable}`}>{children}</body></html>;
}
