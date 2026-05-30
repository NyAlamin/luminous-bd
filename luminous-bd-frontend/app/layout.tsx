import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Luminous BD Ltd | Electric Mobility Solutions",
  description: "Powering a Greener Tomorrow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-base text-text-primary antialiased"
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}