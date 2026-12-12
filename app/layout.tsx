import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://adil240199.github.io/adil-portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ADIL — AI Automation & Full-Stack Development",
  description:
    "Adil builds AI-powered automations, smart integrations and digital products that help businesses work smarter. Business process automation, AI assistants, APIs and custom web applications.",
  keywords: ["AI automation", "full-stack developer", "AI integrations", "business automation", "Next.js", "React", "Django"],
  authors: [{ name: "Adil" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "ADIL — AI Automation & Full-Stack Development",
    description: "Turning ideas into intelligent digital solutions.",
    siteName: "ADIL",
  },
  twitter: { card: "summary_large_image", title: "ADIL — AI Automation & Full-Stack Development", description: "Turning ideas into intelligent digital solutions." },
  icons: { icon: "/adil-portfolio/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
