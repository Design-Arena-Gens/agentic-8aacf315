import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Human SEO Content Generator",
  description: "Craft authentic SEO-friendly articles that feel human made."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
