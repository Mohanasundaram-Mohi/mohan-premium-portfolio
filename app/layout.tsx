import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohanasundaram Selvaraj | BI & Data Analytics Leader",
  description:
    "Professional portfolio of Mohanasundaram Selvaraj — Power BI, Microsoft Fabric, Data Engineering, Python Automation, Risk & Controls.",
  applicationName: "Mohanasundaram Selvaraj Portfolio",
  metadataBase: new URL("https://mohan-premium-portfolio-live.vercel.app"),
  openGraph: {
    title: "Mohanasundaram Selvaraj | BI & Data Analytics Leader",
    description:
      "Explore my experience in Power BI, Microsoft Fabric, data engineering, Python automation, risk and controls.",
    url: "https://mohan-premium-portfolio-live.vercel.app",
    siteName: "Mohanasundaram Selvaraj Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mohanasundaram Selvaraj | BI & Data Analytics Leader",
    description:
      "Power BI, Microsoft Fabric, Data Engineering, Python Automation, Risk & Controls.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#03131b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
