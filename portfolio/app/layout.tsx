import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Press_Start_2P,
  Space_Grotesk,
} from "next/font/google";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-press-start-2p",
});

export const metadata: Metadata = {
  title: "Jenga // System Online",
  description: "Personal developer portfolio.",
};
import { CommandCenter } from "@/components/command-center/command-center";
import { SystemTip } from "@/components/system-tip/system-tip";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="scroll-smooth scrollbar-none overflow-x-clip">
      <body
        className={`
          ${spaceGrotesk.variable}
          ${jetBrainsMono.variable}
          ${pressStart2P.variable}
          bg-background
          font-sans
          text-foreground
          antialiased
        `}
      >
        {children}
        <CommandCenter />
        <SystemTip />
      </body>
    </html>
  );
}
