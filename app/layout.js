import { Geist } from "next/font/google";
import "./globals.css";

// Polices :
// - Apple ? system-ui / -apple-system : fallback Geist `preload: false`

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
