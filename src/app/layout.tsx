import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk, Rajdhani, Orbitron, Press_Start_2P, DM_Sans, Playfair_Display, Exo_2, Montserrat, Poppins, Cinzel } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import ParticleBackground from "@/components/ui/ParticleBackground";
import OsuBackground from "@/components/ui/OsuBackground";
import OsuChrome from "@/components/ui/OsuChrome";
import OsuSoundEffects from "@/components/ui/OsuSoundEffects";
import HollowKnightBackground from "@/components/ui/HollowKnightBackground";
import HollowKnightChrome from "@/components/ui/HollowKnightChrome";
import WelcomeScreen from "@/components/ui/WelcomeScreen";
import MusicPlayer from "@/components/ui/MusicPlayer";
import SectionNavigator from "@/components/ui/SectionNavigator";
import LayoutClient from "./LayoutClient";
import YakuzaOverlays from "@/components/ui/YakuzaOverlays";

// Font configurations
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const rajdhani = Rajdhani({ variable: "--font-rajdhani", subsets: ["latin"], display: "swap", weight: ["300", "400", "500", "600", "700"] });
const orbitron = Orbitron({ variable: "--font-orbitron", subsets: ["latin"], display: "swap" });
const pressStart2P = Press_Start_2P({ variable: "--font-press-start", subsets: ["latin"], display: "swap", weight: "400" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
const playfairDisplay = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], display: "swap" });
const exo2 = Exo_2({ variable: "--font-exo2", subsets: ["latin"], display: "swap" });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], display: "swap", weight: ["700", "800", "900"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], display: "swap", weight: ["600", "700", "800"] });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], display: "swap", weight: ["400", "500", "600", "700", "800", "900"] });

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Interactive portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${rajdhani.variable} ${orbitron.variable} ${pressStart2P.variable} ${dmSans.variable} ${playfairDisplay.variable} ${exo2.variable} ${montserrat.variable} ${poppins.variable} ${cinzel.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--color-background)] text-[var(--color-foreground)]">
        <ThemeProvider>
          <CustomCursor />
          <WelcomeScreen />
          <OsuBackground />
          <OsuChrome />
          <OsuSoundEffects />
          <HollowKnightBackground />
          <HollowKnightChrome />
          <ParticleBackground />
          <YakuzaOverlays />
          <main className="flex-1">{children}</main>
          <MusicPlayer />
          <SectionNavigator />
          <LayoutClient />
        </ThemeProvider>
      </body>
    </html>
  );
}
