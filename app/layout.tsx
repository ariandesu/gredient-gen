import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GradientForge | Premium Gradient & Texture Generator Studio",
  description: "Create stunning CSS gradients, mesh backgrounds, glassmorphic panels, noise textures, and animated auroras. The ultimate design suite for UI/UX designers and frontend developers.",
  keywords: ["gradient generator", "mesh gradient", "glassmorphism generator", "css gradients", "noise textures", "aurora generator", "web design tools", "tailwindcss gradients"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrains.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full bg-[#030303] text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}
