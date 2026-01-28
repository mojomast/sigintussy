import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Ussyverse - Democratizing AI DevOps",
  description: "The foundation for autonomous development. Home of DevUssy, Ralphussy, and SIGINTUSSY. Open patterns for the AI age.",
  keywords: ["AI DevOps", "DevUssy", "Ralphussy", "SIGINTUSSY", "autonomous agents", "open source"],
  authors: [{ name: "The Ussyverse Foundation" }],
  openGraph: {
    title: "The Ussyverse - Democratizing AI DevOps",
    description: "The foundation for autonomous development. Join the revolution.",
    url: "https://ussy.host",
    siteName: "The Ussyverse",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SIGINTUSSY - The mesh goes brrrrrrr",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Ussyverse",
    description: "Democratizing AI DevOps.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body data-theme="nebula">
        {/* Ussyverse Glow Orbs */}
        <div className="glow-orb" style={{ top: '10%', left: '5%' }} />
        <div className="glow-orb magenta" style={{ top: '60%', right: '10%' }} />
        <div className="glow-orb green" style={{ bottom: '20%', left: '30%' }} />

        {/* Cyberpunk Grid Background */}
        <div className="cyberpunk-grid" />

        {/* Floating Particles */}
        <div className="particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 15}s`,
                animationDuration: `${15 + Math.random() * 10}s`,
              }}
            />
          ))}
        </div>

        <div className="digital-rain" />
        <div className="scanlines" />
        {/* Development Warning Banner */}
        <div className="alert-banner">
          ⚠️ <strong>EXPERIMENTAL PROJECT</strong> - SIGINTUSSY is under active development. APIs and features may change.{" "}
          <a href="https://github.com/mojomast/sigintussy" target="_blank" rel="noopener noreferrer">
            View on GitHub →
          </a>
        </div>
        {children}
      </body>
    </html>
  );
}
