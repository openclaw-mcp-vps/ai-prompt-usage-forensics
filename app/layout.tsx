import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Prompt Usage Forensics — Track Which Prompts Drive Revenue",
  description: "Correlate AI prompt performance with business metrics like conversions, revenue, and user engagement. Built for AI product managers and growth teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="37e9f5b0-bc3e-4435-8708-c9f6e715bb41"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
