import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIGINTUSSY - Federated Signals Intelligence Network",
  description: "Deploy sensors, share observations, access collective intelligence. Open source, federated, community-run signals intelligence for researchers, builders, and communities.",
  keywords: ["SIGINT", "signals intelligence", "RF", "mesh network", "open source", "federated", "LoRa", "SDR", "wireless"],
  authors: [{ name: "SIGINTUSSY Team" }],
  openGraph: {
    title: "SIGINTUSSY - Federated Signals Intelligence Network",
    description: "Turn your city into a signals intelligence network. Contribute observations, get access to everyone else's.",
    url: "https://sigintussy.com",
    siteName: "SIGINTUSSY",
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
    title: "SIGINTUSSY - Federated Signals Intelligence Network",
    description: "Deploy sensors, share observations, access collective intelligence.",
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
      <body>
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
