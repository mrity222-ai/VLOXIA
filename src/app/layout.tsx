import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "../context/CartContext";
import PublicShellWrapper from "../components/PublicShellWrapper";
import SmoothScroll from "../components/SmoothScroll";

export const metadata: Metadata = {
  title: "VLOXIA Systems LLP | EV Charging, Solar Energy, Lithium Storage & Power Solutions",
  description:
    "VLOXIA Systems LLP delivers turnkey clean energy infrastructure including EV Charging Stations, Solar Rooftop EPC, and Lithium Battery Storage (BESS). Serving Delhi, Ghaziabad, Noida, Faridabad, Sonipat, Panipat, Karnal, Kurukshetra, Ambala, Yamuna Nagar, Chandigarh, Jaipur, Ajmer, Meerut, Baghpat, Saharanpur, Haridwar, Dehradun, Jalandhar, Ludhiana, and EV Fast-Charging Corridors across National Expressways & Highways.",
  keywords:
    "EV Charging Stations, Solar Rooftop EPC, Lithium Battery Storage, BESS, Tata EZ Power, Delhi EV Charging, Ghaziabad, Noida, Faridabad, Sonipat, Panipat, Karnal, Kurukshetra, Ambala, Yamuna Nagar, Chandigarh EV Hub, Jaipur, Ajmer, Meerut, Baghpat, Saharanpur, Haridwar, Dehradun, Jalandhar, Ludhiana, Highway EV Charging, Expressways Fast Chargers, clean energy solutions",
  openGraph: {
    title: "VLOXIA Systems LLP",
    description:
      "Turnkey EV Charging, Solar EPC & Lithium Storage across Delhi, Noida, Ghaziabad, Haryana, Punjab, Rajasthan, Western UP, Uttarakhand, Expressways & Highways.",
    type: "website",
    locale: "en_IN",
    siteName: "VLOXIA Systems LLP",
  },
  twitter: {
    card: "summary_large_image",
    title: "VLOXIA Systems LLP",
    description:
      "Turnkey EV Charging, Solar EPC & Lithium Storage across Delhi, Noida, Ghaziabad, Haryana, Punjab, Rajasthan, Western UP, Uttarakhand, Expressways & Highways.",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "VLOXIA Systems LLP",
  url: "https://vloxia.com",
  logo: "https://vloxia.com/vloxia-logo.png",
  description:
    "Turnkey EV Charging Infrastructure, Solar Rooftop EPC, and Lithium Battery Energy Storage Systems (BESS) across North India.",
  telephone: "+91-8178810456",
  email: "vloxiasystems@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "A3/55, Sector 15, Rohini",
    addressLocality: "Delhi",
    postalCode: "110089",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Delhi" },
    { "@type": "City", name: "Ghaziabad" },
    { "@type": "City", name: "Noida" },
    { "@type": "City", name: "Faridabad" },
    { "@type": "City", name: "Sonipat" },
    { "@type": "City", name: "Panipat" },
    { "@type": "City", name: "Karnal" },
    { "@type": "City", name: "Kurukshetra" },
    { "@type": "City", name: "Ambala" },
    { "@type": "City", name: "Yamuna Nagar" },
    { "@type": "City", name: "Chandigarh" },
    { "@type": "City", name: "Jaipur" },
    { "@type": "City", name: "Ajmer" },
    { "@type": "City", name: "Meerut" },
    { "@type": "City", name: "Baghpat" },
    { "@type": "City", name: "Saharanpur" },
    { "@type": "City", name: "Haridwar" },
    { "@type": "City", name: "Dehradun" },
    { "@type": "City", name: "Jalandhar" },
    { "@type": "City", name: "Ludhiana" },
    { "@type": "Place", name: "Expressways" },
    { "@type": "Place", name: "Highways" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900 selection:bg-blue-600 selection:text-white min-h-screen">
        <SmoothScroll>
          <CartProvider>
            <PublicShellWrapper>{children}</PublicShellWrapper>
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
