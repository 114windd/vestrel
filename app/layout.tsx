import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${site.name} | Growth and automation for UK accounting practices`,
  description:
    "Websites, SEO and lead systems that bring your practice enquiries, then bespoke automation that helps you handle them.",
  // Remove once the real domain is connected.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
