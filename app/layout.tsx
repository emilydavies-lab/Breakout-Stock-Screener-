import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GlobalFundBand from "@/components/GlobalFundBand";
import AnnouncementBanner from "@/components/AnnouncementBanner";

// Latin subsets, stored in the repository so builds don't depend on Google Fonts.
const canela = localFont({
  variable: "--font-canela",
  src: "./fonts/CormorantGaramond-latin.woff2",
  weight: "300 600",
  adjustFontFallback: "Times New Roman",
});

const sohne = localFont({
  variable: "--font-sohne",
  src: "./fonts/Inter-latin.woff2",
  weight: "100 900",
});

const monoAccent = localFont({
  variable: "--font-mono-accent",
  src: [
    { path: "./fonts/IBMPlexMono-Regular-latin.woff2", weight: "400" },
    { path: "./fonts/IBMPlexMono-Medium-latin.woff2", weight: "500" },
  ],
});

export const metadata: Metadata = {
  title: "Linde Equity",
  description:
    "We invest in exceptional companies built to grow. Independent, concentrated, conviction-driven investment management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${canela.variable} ${sohne.variable} ${monoAccent.variable} h-full`}
    >
      <body className="flex min-h-full flex-col font-body antialiased">
        <AnnouncementBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <GlobalFundBand />
        <Footer />
      </body>
    </html>
  );
}
