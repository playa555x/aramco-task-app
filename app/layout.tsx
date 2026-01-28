import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aramco Deal — Task List",
  description: "Professional task management system for Aramco deal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
