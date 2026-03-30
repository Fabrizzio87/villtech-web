import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VillTech | Soporte Técnico IT en Quilmes",
  description: "Servicio técnico profesional para notebooks, PC y celulares. Soporte remoto, reparaciones y venta de tecnología en Quilmes y zona sur del GBA.",
  keywords: "soporte técnico, reparación notebooks, reparación celulares, soporte remoto, Quilmes, Buenos Aires, IT",
  openGraph: {
    title: "VillTech | Soporte Técnico IT",
    description: "Reparaciones, soporte remoto y venta de tecnología en Quilmes.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
