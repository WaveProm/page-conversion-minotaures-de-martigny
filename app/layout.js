import localFont from "next/font/local";
import "./globals.css";

const sfDisplay = localFont({
  variable: "--font-sf-display",
  display: "swap",
  src: [
    {
      path: "./fonts/SFProDisplay/SF-Pro-Display-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/SFProDisplay/SF-Pro-Display-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/SFProDisplay/SF-Pro-Display-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
});

const sfText = localFont({
  variable: "--font-sf-text",
  display: "swap",
  src: [
    {
      path: "./fonts/SFProText/SF-Pro-Text-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/SFProText/SF-Pro-Text-Medium.otf",
      weight: "500",
      style: "normal",
    },
  ],
});

export const metadata = {
  title: "Minotaures de Martigny",
  description: "Minotaures de Martigny",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${sfDisplay.variable} ${sfText.variable} h-full antialiased selection:bg-black selection:text-white`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
