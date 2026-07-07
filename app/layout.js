import { Geist } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Polices :
// - Apple ? system-ui / -apple-system : fallback Geist `preload: false`
// - Basement Grotesque (Black) : police d'affichage locale (woff2, 24 Ko),
//   hors du premier écran → preload: false pour ne pas alourdir le 1er chargement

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
  preload: false,
});

export const metadata = {
  title: "Minotaures de Martigny",
  description: "Minotaures de Martigny",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${geist.variable} ${basementGrotesque.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
