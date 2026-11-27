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
  title: "PACA – Psychologische Astrologie Coaching Ausbildung | Miia Moon",
  description:
    "Lerne, Menschen zu verstehen. 10 Monate psychologische Astrologie, Coaching und persönliche Transformation. Geburtshoroskope deuten, unbewusste Muster erkennen, Menschen begleiten. Neuer Durchgang ab 21. März 2027.",
  keywords: [
    "Astrologie Ausbildung",
    "Astrologie Coaching Ausbildung",
    "Psychologische Astrologie",
    "Astrologie lernen",
    "Astrologin werden",
    "Coaching Ausbildung",
    "Geburtshoroskop deuten",
    "Astrologie Ausbildung online",
    "Coaching Ausbildung Frauen",
    "Nervensystemarbeit",
    "Astrologie Coaching",
    "PACA Ausbildung",
  ],
  openGraph: {
    title: "PACA – Lerne, Menschen zu verstehen. Und dich selbst gleich mit. | Miia Moon",
    description:
      "10 Monate psychologische Astrologie, Coaching und Transformation. Geburtshoroskope verstehen, Muster erkennen, Menschen begleiten. Ab 21. März 2027.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Miia Moon – PACA Psychologische Astrologie Coaching Ausbildung",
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
