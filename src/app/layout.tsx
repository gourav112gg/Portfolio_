import type { Metadata, Viewport } from "next";
import {
  Inter,
  JetBrains_Mono,
  Playfair_Display,
  Alex_Brush,
} from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { ContentProvider } from "@/context/ContentContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-alex-brush",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gourav Garg | AI & Software Engineer",
  description:
    "A passionate developer building digital experiences that inspire. Explore my projects, skills, and professional journey.",
  keywords: [
    "developer",
    "portfolio",
    "web development",
    "full stack",
    "react",
    "nextjs",
  ],
  openGraph: {
    title: "Gourav Garg | AI & Software Engineer",
    description:
      "A passionate developer building digital experiences that inspire.",
    siteName: "Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gourav Garg | AI & Software Engineer",
    description:
      "A passionate developer building digital experiences that inspire.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} ${alexBrush.variable} antialiased selection:bg-white selection:text-black dark:selection:bg-white dark:selection:text-black`}
      >
        <AppProvider>
          <ContentProvider>{children}</ContentProvider>
        </AppProvider>
      </body>
    </html>
  );
}
