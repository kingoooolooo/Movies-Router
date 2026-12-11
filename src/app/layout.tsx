import type { Metadata } from "next";
import { Archivo, Bebas_Neue } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SetupNotice from "@/components/SetupNotice";
import "./globals.css";

const display = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const body = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Movie's Router — Find Your Next Stop in Cinema",
    template: "%s | Movie's Router",
  },
  description:
    "Browse trending movies and TV shows, ratings, cast and official trailers. Metadata by TMDB.",
  openGraph: {
    title: "Movie's Router",
    description: "Find your next stop in cinema — trending movies, TV shows and trailers.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0a0a0c] text-zinc-100">
        <Header />
        <SetupNotice />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
