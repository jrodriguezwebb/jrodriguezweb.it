import EntryRedirect from "@/components/rebranding/EntryRedirect";
import Image from "next/image";

export default function EntryPage(){return <main className="entry-page"><Image src="/rebranding/favicon-brand.webp" alt="jrodriguezweb.it" width={90} height={90}/><h1>jrodriguezweb.it</h1><p>Elige tu idioma · Choose your language</p><nav aria-label="Language"><a className="button button-primary" href="/es/" lang="es">Español</a><a className="button button-outline" href="/en/" lang="en">English</a></nav><EntryRedirect/></main>;}
