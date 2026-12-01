import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import AIChatbot from "@/components/AIChatbot";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.portfolioUrl),
  title: {
    default: `${PROFILE.name} | ${PROFILE.title}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "AI/ML Engineer | Computer Vision | Applied AI | Python Backend. Portfolio of Samarth Shiva Solanki featuring sports analytics, YOLO computer vision, smart-sensor ML, AI agents, and NLP systems.",
  keywords: [
    "Samarth Shiva Solanki",
    "Samarth Solanki",
    "AI/ML Engineer",
    "Computer Vision",
    "Python Backend",
    "FastAPI",
    "YOLO",
    "OpenCV",
    "Machine Learning",
    "NLP",
  ],
  openGraph: {
    title: `${PROFILE.name} | ${PROFILE.title}`,
    description: PROFILE.heroHeadline,
    url: PROFILE.portfolioUrl,
    siteName: PROFILE.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geistMono.variable} antialiased dark bg-background text-text-primary`}
    >
      <body className="min-h-screen flex flex-col font-sans">
        <CustomCursor />
        {children}
        <AIChatbot />
      </body>
    </html>
  );
}
