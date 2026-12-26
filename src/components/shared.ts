import { requestPages } from "@/data/requestPages";
import { catalog, topics, type T } from "@/data/catalog";
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export function language(en: boolean, id: string) {
  const t: T = (ar, eng) => (en ? eng : ar);
  const data = catalog(t);
  const titles: Record<string, string> = {
    "": t("الرئيسية", "Home"),
    ...Object.fromEntries(
      Object.entries(requestPages).map(([key, text]) => [key, t(...text)]),
    ),
    ...Object.fromEntries(
      topics.map((k, i) => [
        k,
        t(
          "البرامج والتدريب|التعليم الإلكتروني|الخدمات المؤسسية|المشاريع والإنجازات|الأخبار والمقالات|عن الأكاديمية|المدربون والخبراء|خدمات المتدربين والخريجين|الشراكات وفرص التعاون|تواصل معنا|طلب خدمة|سياسة الخصوصية|الشروط والأحكام",
          "Training programmes|E-learning|Institutional services|Projects and impact|News and insights|About us|Trainers and experts|Learners and alumni|Partnerships|Contact us|Request a service|Privacy policy|Terms of use",
        ).split("|")[i],
      ]),
    ),
    ...Object.fromEntries(data.all.map((x) => [x.id, x.name])),
  };
  const url = (path = "") =>
    basePath + (en ? "/en/" : "/") + path.replace(/^([^#]+)(?=#|$)/, "$1/");
  return {
    en,
    t,
    data,
    titles,
    id,
    url,
    brand: t("أكاديمية فيوتشر ليدرز", "Future Leaders Academy"),
    address: t("البريقة، عدن، اليمن", "Al Buraiqah, Aden, Yemen"),
  };
}
export const photo = (img: string) => basePath + "/images/" + img + ".webp";
export const number = (n: number) => String(n).padStart(2, "0");
