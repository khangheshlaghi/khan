import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import { DuotoneFilter } from "@/components/Duo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    images: ["/media/saeed-dj.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ebebeb",
};

const motionScript = `document.documentElement.classList.add(matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduced" : "motion")`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <DuotoneFilter />
        {children}
      </body>
    </html>
  );
}
