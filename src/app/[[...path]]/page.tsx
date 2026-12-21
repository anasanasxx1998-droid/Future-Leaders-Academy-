import { topics, catalog } from "@/data/catalog";
import Site from "@/components/Site";
import { basePath, language } from "@/components/shared";
type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  const paths = ["", ...topics, ...catalog((a) => a).all.map((x) => x.id)];
  return paths.flatMap((id) => [
    { path: id ? id.split("/") : [] },
    { path: ["en", ...id.split("/").filter(Boolean)] },
  ]);
}
async function route(params: Props["params"]) {
  const path = (await params).path ?? [];
  const en = path[0] === "en";
  return { en, id: path.slice(en ? 1 : 0).join("/") };
}
export async function generateMetadata({ params }: Props) {
  const { en, id } = await route(params);
  const { titles, brand } = language(en, id);
  return {
    title: id ? titles[id] + " | " + brand : brand,
    icons: { icon: basePath + "/mark.svg" },
  };
}
export default async function Page({ params }: Props) {
  return <Site {...await route(params)} />;
}
