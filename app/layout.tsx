
import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Orbitron,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danny-portfolio-dusky.vercel.app"),

  title: {
    default: "DANNY.DEV | Software Engineer & Developer",
    template: "%s | DANNY.DEV",
  },

  applicationName: "DANNY.DEV",

  description:
    "The portfolio of Danny Binley, a Salesforce Developer and Software Engineer building modern software, AI-powered applications and interactive digital experiences.",

  keywords: [
    "Danny Binley",
    "DANNY.DEV",
    "Software Engineer",
    "Software Developer",
    "Salesforce Developer",
    "Frontend Developer",
    "Full-Stack Development",
    "React",
    "Next.js",
    "TypeScript",
    "AI Applications",
  ],

  authors: [{ name: "Danny Binley" }],
  creator: "Danny Binley",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    title: "DANNY.DEV | Software Engineer & Developer",
    description:
      "Explore my software engineering portfolio, professional experience and independent projects across web development, AI and interactive technology.",
    siteName: "DANNY.DEV",
    images: [
      {
        url: "/og-image.png",
        width: 1712,
        height: 912,
        alt: "DANNY.DEV cyberpunk developer portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "DANNY.DEV | Software Engineer & Developer",
    description:
      "Software engineering, AI-powered applications and interactive digital experiences.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
