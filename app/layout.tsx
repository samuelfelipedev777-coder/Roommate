import type { Metadata } from "next";
import { Playfair_Display, Roboto } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/src/lib/SmoothScroll";
import Header from "@/src/components/layout/Header";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Roommate - Learn english",
  description: "Aprenda inglês com filosofia e estoicismo. Um método simples e leve para evoluir todos os dias, com constância, clareza e propósito.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[var(--font-roboto)]">
        <Header />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}