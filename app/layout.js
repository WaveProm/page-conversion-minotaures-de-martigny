import { Geist } from "next/font/google";
import "./globals.css";

// Polices : on ne livre AUCUN fichier SF Pro.
// - Apple (Mac/iPhone) : system-ui / -apple-system => San Francisco déjà installé → 0 octet.
// - Non-Apple : fallback Geist. `preload: false` => Geist n'est téléchargé que s'il sert
//   réellement (donc jamais sur Apple, où system-ui gagne).
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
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
      className={`${geist.variable} h-full antialiased selection:bg-black selection:text-white`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
