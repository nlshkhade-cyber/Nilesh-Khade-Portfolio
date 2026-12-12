import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nilesh Dnyandeo Khade | Academic & Research Portfolio",
  description: "Academic profile, research interests, thesis work and scholarly activities of Nilesh Dnyandeo Khade.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
