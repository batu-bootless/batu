import type { Metadata, Viewport } from "next";

import { BOOT_SCRIPT } from "@/components/sites/billysweeney/boot-script";

// Stylesheets of billysweeney.com, in the order the source page loads them.
import "@/components/sites/billysweeney/styles/normalize-8.0.1.css";
import "@/components/sites/billysweeney/styles/reset.css";
import "@/components/sites/billysweeney/styles/font.css";
import "@/components/sites/billysweeney/styles/variables.css";
import "@/components/sites/billysweeney/styles/color.css";
import "@/components/sites/billysweeney/styles/style.css";
import "@/components/sites/billysweeney/styles/grid.css";
import "@/components/sites/billysweeney/styles/media-queries.css";

const description = "Hello there, I’m a designer who cares about making beautiful things that help people.";

export const metadata: Metadata = {
  title: "Billy Sweeney — Designer",
  description,
  keywords: ["designer", "product designer", "brand designer", "design director", "seattle", "best designers"],
  // Points search engines at the original site rather than this copy.
  alternates: { canonical: "https://billysweeney.com" },
  icons: { shortcut: "/sites/billysweeney/app/favicon-32x32.png" },
  openGraph: {
    siteName: "Billy Sweeney",
    title: "Billy Sweeney — Designer",
    description,
    type: "website",
    images: ["/sites/billysweeney/app/sharing-image-2400x2400.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Billy Sweeney — Designer",
    description,
    images: ["/sites/billysweeney/app/sharing-image-2400x2400.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="cover--is--visible is--loading theme--16" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
