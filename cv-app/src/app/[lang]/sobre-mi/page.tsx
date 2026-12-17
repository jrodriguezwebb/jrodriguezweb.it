export { generateMetadata, default } from "../about/page";

export function generateStaticParams() {
  return [{ lang: "es" }];
}

