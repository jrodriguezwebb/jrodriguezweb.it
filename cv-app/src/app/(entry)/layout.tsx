import "../site.scss";
import type {Metadata} from "next";
import { localizedAlternates, siteUrl } from "@/lib/site-seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "jrodriguezweb.it",
  description: "Jesús Rodríguez, software, AI and technology. Español / English.",
  icons: { icon: "/rebranding/favicon-icon.png" },
  alternates: { ...localizedAlternates("en"), canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "jrodriguezweb.it",
    description: "Jesús Rodríguez, software, AI and technology. Español / English.",
    siteName: "jrodriguezweb.it",
    locale: "en_GB",
    alternateLocale: ["es_ES"],
    images: [
      {
        url: "/rebranding/banner-linkedin.png",
        width: 2172,
        height: 724,
        alt: "jrodriguezweb.it — Tech · Development · AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "jrodriguezweb.it",
    description: "Jesús Rodríguez, software, AI and technology. Español / English.",
    images: ["/rebranding/banner-linkedin.png"],
  },
};
export default function EntryLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
