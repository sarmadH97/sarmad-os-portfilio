import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sarmadhussain.dev"),
  title: "Sarmad Hussain | Software Engineering, Full-stack & AI",
  openGraph: { siteName: "Sarmad Hussain", type: "website", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  description: "Full-stack software engineering, AI-enabled products, and technical consulting by Sarmad Hussain.",
  verification: {
    google: "KIqipSReRn-SjaToYVPEJi6iEMj5z-zQzEp7qZhNGGU",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
