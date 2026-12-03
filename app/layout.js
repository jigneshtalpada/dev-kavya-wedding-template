import { Noto_Sans_Gujarati, Noto_Serif_Gujarati, Noto_Serif } from "next/font/google";
import { weddingData } from "@/data/weddingData";
import "./globals.css";

const notoSansGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gujarati-sans",
  display: "swap",
});

const notoSerifGujarati = Noto_Serif_Gujarati({
  subsets: ["gujarati", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-gujarati-serif",
  display: "swap",
});

const notoSerifLatin = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-latin-serif",
  display: "swap",
});

export const metadata = {
  title: `${weddingData.brand.titleGujarati} — ${weddingData.couple.shortDisplay} | શાહી ગુજરાતી લગ્ન આમંત્રણ`,
  description: `${weddingData.brand.tagline} ${weddingData.couple.groom.fullName} અને ${weddingData.couple.bride.fullName} ના શુભલગ્ન — ${weddingData.weddingDate.gujaratiDisplay}, ${weddingData.venue.nameGujarati}.`,
  openGraph: {
    title: `${weddingData.brand.titleGujarati} — ${weddingData.couple.shortDisplay}`,
    description: weddingData.brand.tagline,
    type: "website",
    locale: "gu_IN",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#641D2D",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="gu"
      className={`${notoSansGujarati.variable} ${notoSerifGujarati.variable} ${notoSerifLatin.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
