import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  title: {
    default: "Agency Next.js Starter",
    template: "%s",
  },
  description:
    "Headless WordPress and Next.js App Router frontend starter powered by ACF Flexible Content.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <main id="primary" className="site-main acf-flex-builder-page-template">
          {children}
        </main>
      </body>
    </html>
  );
}
