import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Encabezado } from "@/components/Encabezado";
import { Pie } from "@/components/Pie";

// Fuentes alojadas en el propio proyecto (no dependen de Google al publicar).
const unbounded = localFont({
  src: "./fonts/unbounded.woff2",
  variable: "--font-unbounded",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nuarz",
  description: "Indumentaria nacida en la cultura pop. Una oscuridad que brilla.",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${unbounded.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Encabezado />
        {children}
        <Pie />
      </body>
    </html>
  );
}
