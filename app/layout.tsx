import type { Metadata } from "next";
import { Inter, Pinyon_Script, Instrument_Serif, Playfair_Display, Bebas_Neue } from "next/font/google";
import "./globals.css";
import GlobalUI from "./components/GlobalUI";
import SiteLoader from "./components/SiteLoader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
  preload: false,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  preload: false,
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-melodrama",
  preload: false,
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: "Calista Suherman — Portfolio",
  description: "Video editing, tutorials, templates, and the Editing 101 guide by Calista Suherman",
  icons: { icon: "/ce-icon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="loader-active">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} ${pinyon.variable} ${instrumentSerif.variable} ${playfair.variable} ${bebas.variable} bg-bg text-text-primary antialiased`}>
        <SiteLoader />
        <GlobalUI />
        {children}
      </body>
    </html>
  );
}
