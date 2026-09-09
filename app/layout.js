import { Analytics } from "@vercel/analytics/next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  preload: false,
});

const basementGrotesque = localFont({
  src: "./fonts/BasementGrotesque-Black.woff2",
  variable: "--font-basement",
  weight: "900",
  display: "swap",
  preload: true,
});

export const metadata = {
  metadataBase: new URL("https://www.minotaures.ch"),
  title: {
    default: "La référence du Baseball en Valais · Les Minotaures de Martigny",
    template: "%s · Les Minotaures de Martigny",
  },
  description:
    "Club de baseball à Martigny (Valais) depuis 2008, dès 9 ans et sans niveau requis. Matériel fourni, 2 entraînements d'essai offerts.",
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr-CH"
      className={`${geist.variable} ${basementGrotesque.variable} h-full antialiased`}
    >
      <body className="bg-black">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
