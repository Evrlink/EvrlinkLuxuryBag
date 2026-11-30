import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const didot = localFont({
  src: [
    { path: "../public/Didot.woff2", weight: "400", style: "normal" },
    { path: "../public/Didot Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/Didot Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-didot",
  display: "swap",
});

const didotTitle = localFont({
  src: "../public/Didot Title.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-didot-title",
  display: "swap",
});

const frutiger = localFont({
  src: "../public/Frutiger.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-frutiger",
  display: "swap",
});

const siteTitle = "Evrlink | Reference Cards for Luxury Brands";
const siteDescription =
  "Evrlink gives luxury brands a Reference Card for every piece sold. Issued at checkout, kept by your customer, recorded on Base.";

export const metadata: Metadata = {
  metadataBase: new URL("https://evrlink.com"),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "https://evrlink.com" },
  openGraph: {
    type: "website",
    url: "https://evrlink.com",
    siteName: "Evrlink",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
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
      className={`${didot.variable} ${didotTitle.variable} ${frutiger.variable}`}
    >
      <body style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
        {children}
      </body>
    </html>
  );
}
