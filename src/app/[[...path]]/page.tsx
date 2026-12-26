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
  const { titles, brand, t, data } = language(en, id);
  return {
    title: id
      ? titles[id] + " | " + brand
      : t(
          "أكاديمية فيوتشر ليدرز للتدريب والتأهيل والاستشارات | عدن",
          "Future Leaders Academy | Training and Consulting in Aden",
        ),
    description:
      data.all.find((x) => x.id === id)?.intro ||
      t(
        "أكاديمية فيوتشر ليدرز للتدريب والتأهيل والاستشارات في البريقة، عدن. استكشف الدورات والتدريب المهني وخدمات الشركات والمنظمات.",
        "Explore courses, vocational education and training services for companies and NGOs at Future Leaders Academy in Aden, Yemen.",
      ),
    icons: { icon: basePath + "/academy-icon.png" },
  };
}
export default async function Page({ params }: Props) {
  return <Site {...await route(params)} />;
}
