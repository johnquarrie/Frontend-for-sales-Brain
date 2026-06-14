import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Sales Brain — AI Sales Automation",
  description: "Closed-loop AI sales engine powered by Claude & n8n",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
