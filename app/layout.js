import { Geist } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Polices :
// - Apple ? system-ui / -apple-system : fallback Geist `preload: false`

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
  // Domaine PROVISOIRE (dérivé de l'e-mail president@minotaures.ch) : à confirmer
  // au feu vert client. Tout le reste des URLs reste relatif à cette base.
  metadataBase: new URL("https://minotaures.ch"),
  title: {
    default: "La référence du Baseball en Valais · Les Minotaures de Martigny",
    template: "%s · Les Minotaures de Martigny",
  },
  description:
    "Club de baseball à Martigny depuis 2008, de 9 à 99 ans et sans niveau requis. Juniors et adultes, matériel fourni : réservez vos 2 entraînements d'essai offerts.",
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
      <body className="bg-black">{children}</body>
    </html>
  );
}
