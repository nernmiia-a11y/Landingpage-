import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Psychologische Astrologen Coaching Ausbildung (PACA) | Miia Moon",
  description:
    "Werde Astrologin und Coach: Die Premium-Ausbildung in psychologischer Astrologie, Coaching und Nervensystemarbeit. Lerne Astrologie professionell, begleite Menschen und baue dein Soul Business auf. 10 Module, 10 Monate, online.",
  keywords: [
    "Astrologie Ausbildung",
    "Astrologie Coaching Ausbildung",
    "Psychologische Astrologie",
    "Astrologie lernen",
    "Astrologin werden",
    "Coaching Ausbildung",
    "Spirituelles Business",
    "Soul Business aufbauen",
    "Astrologie Ausbildung online",
    "Coaching Ausbildung Frauen",
    "Nervensystemarbeit",
    "Personal Brand aufbauen",
  ],
  openGraph: {
    title: "Psychologische Astrologen Coaching Ausbildung, für Frauen die sichtbar werden wollen | Miia Moon",
    description:
      "Psychologische Astrologie, Coaching und Nervensystemarbeit. Werde zur Frau, die ihrer Stimme vertraut und Menschen bewegt.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Miia Moon – Psychologische Astrologie Coaching Ausbildung",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ background: "#FAFAF8", color: "#2C2825" }}>
        {children}
      </body>
    </html>
  );
}
