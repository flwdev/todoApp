import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

const display = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "FocusFlow Todos",
  description:
    "A productivity-forward to-do app demo showcasing rapid shipping with AI-assisted workflows.",
  openGraph: {
    title: "FocusFlow Todos",
    description:
      "A productivity-forward to-do app demo showcasing rapid shipping with AI-assisted workflows.",
    url: "https://example.com",
    siteName: "FocusFlow Todos"
  },
  twitter: {
    card: "summary_large_image",
    title: "FocusFlow Todos",
    description:
      "A productivity-forward to-do app demo showcasing rapid shipping with AI-assisted workflows."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="bg-slate-950 text-slate-50 antialiased">{children}</body>
    </html>
  );
}
