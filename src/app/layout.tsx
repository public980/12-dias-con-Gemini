import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Polo Norte",
  description:
    "Escribe tu carta para Santa Claus, envíala al Polo Norte y recibe tu postal navideña personalizada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#fdf8f2] text-[#1f2421]">
        {children}
      </body>
    </html>
  );
}
