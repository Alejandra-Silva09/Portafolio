import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: "Rosnelis Silva | Full Stack Developer",
  description: "Portfolio profesional de Rosnelis Silva, desarrolladora Full Stack junior con un enfoque estético y minimalista.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased text-gray-900 selection:bg-rosegold-200 selection:text-rosegold-900">
        {children}
      </body>
    </html>
  );
}
