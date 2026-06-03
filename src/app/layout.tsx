import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://zynta.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zynta — Ecossistema de marketing e crescimento digital",
    template: "%s | Zynta",
  },
  description:
    "Tudo que sua empresa precisa para crescer, em um só ecossistema. Tráfego, conteúdo, branding, audiovisual, sites e estratégia integrados.",
  keywords: [
    "agência de marketing",
    "ecossistema de marketing",
    "tráfego pago",
    "branding",
    "audiovisual",
    "marketing médico",
    "Zynta",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Zynta",
    title: "Zynta — Ecossistema de marketing e crescimento digital",
    description:
      "Conectamos estratégia, conteúdo e autoridade para impulsionar negócios.",
    images: [
      {
        url: "/bastidores/cliente-zynta-encontro-manoel-soares-globo.jpg",
        width: 1275,
        height: 1422,
        alt: "Cliente da Zynta com Manoel Soares no programa Encontro da Globo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zynta — Ecossistema de marketing",
    description:
      "Conectamos estratégia, conteúdo e autoridade para impulsionar negócios.",
    images: ["/bastidores/cliente-zynta-encontro-manoel-soares-globo.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
