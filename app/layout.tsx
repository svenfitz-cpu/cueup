import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CueUp – Events & Style-Market der Dance-Community",
  description:
    "Masterclasses, Events und der Sekundärmarkt für seltene Neon-Dance-Wear. Mobile-first, für die Community gebaut.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={sora.variable}>
      <body className="min-h-dvh bg-bg font-[family-name:var(--font-sora)] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
