import type { Metadata, Viewport } from "next";
import { Albert_Sans, Fragment_Mono } from "next/font/google";
import "./globals.css";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-albert-sans",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-fragment-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#edf5ff",
};

export const metadata: Metadata = {
  title: "Mohammed Kashimji — AI & GenAI Portfolio",
  description:
    "Mohammed Kashimji is an Artificial Intelligence & Machine Learning student exploring Artificial Intelligence, Generative AI, innovation, and technology-driven problem solving.",
  keywords: [
    "Mohammed Kashimji",
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Portfolio",
    "Computer Vision",
    "AI Student",
  ],
  authors: [{ name: "Mohammed Kashimji" }],
  creator: "Mohammed Kashimji",
  openGraph: {
    title: "Mohammed Kashimji — AI & GenAI Portfolio",
    description:
      "Mohammed Kashimji is an Artificial Intelligence & Machine Learning student exploring Artificial Intelligence, Generative AI, innovation, and technology-driven problem solving.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${albertSans.variable} ${fragmentMono.variable} scroll-smooth`}>
      <body className="font-sans bg-paper text-ink selection:bg-cyan-100 selection:text-ink antialiased">
        {children}
      </body>
    </html>
  );
}