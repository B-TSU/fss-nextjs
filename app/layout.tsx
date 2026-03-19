import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Family Support Services of the Bay Area",
  description:
    "Keeping Families Healthy and Intact since 1989. Learn about our programs and how to support our work across Alameda, Contra Costa, and San Francisco counties.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
