import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ramblings — Whispered Worlds",
  description: "An evocative hero section for a ramblings website, weaving thoughts into motion."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
