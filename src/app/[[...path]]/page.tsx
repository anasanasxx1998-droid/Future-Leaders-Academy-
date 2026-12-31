import Dashboard from "@/components/admin/Dashboard";
import { requestPages } from "@/data/requestPages";
import { topics, catalog } from "@/data/catalog";
import Site from "@/components/Site";
import { basePath, language } from "@/components/shared";
type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  const paths = [
    "",
    "admin",
    ...topics,
    ...Object.keys(requestPages),
    ...catalog((a) => a).all.map((x) => x.id),
  ];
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
  if (id === "admin")
    return {
      title: t("لوحة الإدارة التجريبية", "Demo administration") + " | " + brand,
      robots: { index: false, follow: false },
      icons: { icon: basePath + "/academy-icon.png" },
    };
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
    alternates: process.env.NEXT_PUBLIC_SITE_URL
      ? {
          canonical:
            process.env.NEXT_PUBLIC_SITE_URL + language(en, id).url(id),
          languages: {
            ar: process.env.NEXT_PUBLIC_SITE_URL + language(false, id).url(id),
            en: process.env.NEXT_PUBLIC_SITE_URL + language(true, id).url(id),
          },
        }
      : undefined,
    icons: { icon: basePath + "/academy-icon.png" },
  };
}
export default async function Page({ params }: Props) {
  const page = await route(params);
  if (page.id === "admin") return <Dashboard en={page.en} />;
  return <Site {...page} />;
}
