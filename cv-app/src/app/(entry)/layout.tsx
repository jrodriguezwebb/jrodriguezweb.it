import "../rebranding.scss";
import type {Metadata} from "next";
import { localizedAlternates, siteUrl } from "@/lib/site-seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "jrodriguezweb.it",
  description: "Jesús Rodríguez, software, AI and technology. Español / English.",
  icons: { icon: "/rebranding/favicon.png" },
  alternates: { ...localizedAlternates("en"), canonical: "/" },
};
export default function EntryLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
