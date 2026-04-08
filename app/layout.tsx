import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Redemption Coffee",
  description: "Website scaffold for Redemption Coffee."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
