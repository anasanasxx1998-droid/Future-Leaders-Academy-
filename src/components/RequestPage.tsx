import { ArrowLeft, ChevronLeft, Phone, ShieldCheck } from "lucide-react";
import { tel, type T } from "@/data/catalog";
import { photo } from "./shared";
import { Form } from "./Forms";
import { useSite } from "./ui";

function guidance(
  t: T,
): Record<
  string,
  { image: string; intro: string; link: string; label: string; tip: string }
> {
  return {
    training: {
      image: "class",
      intro: t(
        "اختر البرنامج وحدّد مستواك والوقت المناسب لك. تواصل مع الأكاديمية لتأكيد موعد الدفعة وتوفّر مقعد.",
        "Choose a programme, your current level and a preferred time. Contact the Academy to confirm the next intake and availability.",
      ),
      link: "training",
      label: t("تصفّح البرامج", "Browse programmes"),
      tip: t(
        "إذا كانت لديك خبرة سابقة، اذكر المهام التي تنجزها حاليًا والمهارة التي ترغب في إتقانها.",
        "Mention tasks you already handle and one skill you would like to master.",
      ),
    },
    general: {
      image: "advisor",
      intro: t(
        "اختر القسم الأقرب إلى سؤالك، ثم اكتب الموضوع والتفاصيل التي تحتاج إلى توضيحها.",
        "Choose the area closest to your question, then enter the subject and the details you want clarified.",
      ),
      link: "contact",
      label: t("طرق التواصل مع الأكاديمية", "Ways to reach the Academy"),
      tip: t(
        "للاستفسار عن موعد أو رسوم، اذكر اسم البرنامج وطريقة الحضور التي تفضّلها.",
        "For dates or fees, include the programme name and whether you prefer to study online or in person.",
      ),
    },
    capacity: {
      image: "meeting",
      intro: t(
        "صِف احتياج فريقك وحدّد حجم المجموعة ومكان التدريب والفترة المقترحة.",
        "Outline your team’s training needs, group size, location and proposed dates.",
      ),
      link: "services/capacity",
      label: t("برامج تدريب المؤسسات", "Training for organisations"),
      tip: t(
        "اذكر مهمة يواجه الفريق صعوبة في تنفيذها، وكيف ستقيس التحسّن بعد التدريب.",
        "Give an example of a task your team finds difficult and how you would measure improvement after training.",
      ),
    },
    equipment: {
      image: "projector",
      intro: t(
        "حدّد نوع المعدات وكميتها ومدة الاستخدام ومكان التسليم. راجع التوفّر والمواصفات مع الأكاديمية قبل الحجز.",
        "Specify the equipment, quantities, rental period and delivery location. Check availability and specifications with the Academy before booking.",
      ),
      link: "services/equipment",
      label: t("دليل المعدات والتجهيزات", "Equipment guide"),
      tip: t(
        "إذا احتجت إلى أكثر من نوع، اكتب بقية المعدات والكمية المطلوبة من كل نوع في خانة التفاصيل.",
        "For a mixed order, list any additional items and the quantity of each in the details field.",
      ),
    },
    venues: {
      image: "hall",
      intro: t(
        "اختر قاعة أو اطلب دعمًا لوجستيًا في موقعك، وحدّد عدد الحضور وموعد الفعالية.",
        "Select a venue or request logistical support at your own site. Specify attendance and event dates.",
      ),
      link: "services/venues",
      label: t("القاعات وتجهيزات الفعاليات", "Venues and event setup"),
      tip: t(
        "وضّح توزيع المقاعد المطلوب واحتياجات الوصول والتجهيزات الصوتية، أو حدّد مواقع التوريد عند طلب النقل.",
        "Describe seating, access and audio needs. For transport, list pickup and delivery points.",
      ),
    },
    centres: {
      image: "lab",
      intro: t(
        "حدّد المنطقة وعدد المتدربين وحالة الموقع لتخطيط مساحة مؤقتة تناسب مدة المشروع.",
        "Identify the area, learner numbers and site readiness to plan a temporary space for the duration of your project.",
      ),
      link: "services/centres#planner",
      label: t("جرّب مخطّط المركز التدريبي", "Try the centre planner"),
      tip: t(
        "اذكر عدد المجموعات، والأجهزة المطلوبة لكل مجموعة، وتوفّر الكهرباء والاتصال في الموقع.",
        "Include group sizes, devices needed per group and the power and internet available on site.",
      ),
    },
    quote: {
      image: "planning",
      intro: t(
        "اختر الخدمة وحدّد موقع التنفيذ والفترة المتوقعة والموعد المطلوب لاستلام العرض.",
        "Select the service, location, delivery period and the date by which you need a proposal.",
      ),
      link: "services",
      label: t("استكشف الخدمات المؤسسية", "Explore institutional services"),
      tip: t(
        "لإعداد عرض قابل للمقارنة، اذكر الكميات أو عدد المستفيدين والمخرجات المطلوبة لكل بند.",
        "For a comparable quote, specify quantities or participant numbers and the deliverables for each item.",
      ),
    },
  };
}

export function RequestPage() {
  const { t, id, url, titles } = useSite();
  const type = id.split("/")[1];
  const guide = guidance(t)[type];
  return (
    <section className="enquiry-page">
      <div className="wrap enquiry-grid">
        <div className="enquiry-copy">
          <div className="folio-crumb">
            <a href={url()}>{titles[""]}</a>
            <ChevronLeft size={15} aria-hidden />
            <a href={url("request")}>{t("نماذج الطلبات", "Request forms")}</a>
          </div>
          <h1>{titles[id]}</h1>
          <p>{guide.intro}</p>
        </div>
        <Form initial={type} standalone />
        <aside className="enquiry-guide">
          <a className="enquiry-cover" href={url(guide.link)}>
            <img src={photo(guide.image)} alt="" width="440" height="230" />
            <span>
              {guide.label}
              <ArrowLeft size={20} />
            </span>
          </a>
          <h2>{t("ماذا أكتب في التفاصيل؟", "What should I include?")}</h2>
          <p>{guide.tip}</p>
          <div className="enquiry-contact">
            <a href={"tel:" + tel}>
              <Phone size={17} /> <bdi dir="ltr">+967 776 630 201</bdi>
            </a>
            <a href={url("privacy")}>
              <ShieldCheck size={18} />
              {titles.privacy}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
