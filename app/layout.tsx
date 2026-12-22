import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VEKTOR OS — Venture Operating System",
  description: "Zentrale Steuerung für Produktentwicklung und Unternehmensportfolio."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
