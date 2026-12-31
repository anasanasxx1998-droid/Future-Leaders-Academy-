import { useState } from "react";
import { ArrowLeft, Check, Monitor, Users, Wrench } from "lucide-react";
import { useSite } from "./ui";
import { photo, number } from "./shared";

export function CentrePlanner({ onApply }: { onApply: (s: string) => void }) {
  const { t } = useSite();
  const [selected, choose] = useState(0);
  const [extras, setExtras] = useState<string[]>([]);
  const options = [
    t("نقل التجهيزات", "Equipment transport"),
    t("دعم تقني أثناء الجلسات", "In-session technical support"),
    t("تنسيق فترات تدريب متعددة", "Multiple training shifts"),
  ];
  const plans = [
    {
      icon: Monitor,
      img: "lab",
      title: t("معمل حاسوب", "Computer lab"),
      points: t(
        "تحديد التطبيقات وعدد الأجهزة لكل مجموعة|اختبار الطاقة الاحتياطية وسرعة الاتصال|إعداد حسابات منفصلة وملفات تدريب لكل جلسة",
        "Plan software and device counts per group|Test backup power and connectivity|Prepare individual accounts and practice files",
      ),
    },
    {
      icon: Wrench,
      img: "sewing",
      title: t("ورشة مهنية", "Vocational workshop"),
      points: t(
        "تحديد محطات العمل ومسافات الحركة الآمنة|تجربة الأدوات وفحص التهوية ووسائل الوقاية|توزيع المواد التدريبية وجدولة الصيانة",
        "Plan workstations and safe circulation|Check tools, ventilation and protective equipment|Allocate practice materials and schedule maintenance",
      ),
    },
    {
      icon: Users,
      img: "board",
      title: t("قاعة تفاعلية", "Interactive classroom"),
      points: t(
        "ترتيب المقاعد في مجموعات تتناسب مع الأنشطة|فحص وضوح الشاشة والصوت من آخر القاعة|تجهيز وسائل التيسير وتسجيل الحضور",
        "Arrange group seating around the activities|Test visibility and sound from the back row|Prepare facilitation supplies and attendance records",
      ),
    },
  ];
  const current = plans[selected];
  return (
    <section className="dark section folio-planner" id="planner">
      <div className="wrap split">
        <div className="folio-plan-head">
          <div className="eyebrow">{t("تخطيط المساحة", "Space planning")}</div>
          <h2>
            {t("أي بيئة يحتاجها مشروعك؟", "What space does your project need?")}
          </h2>
          <p>
            {t(
              "اختر نموذجًا لاستعراض قائمة التجهيزات المقترحة وإضافتها إلى طلبك.",
              "Choose a layout to review a proposed checklist and add it to your request.",
            )}
          </p>
          <div
            className="plans"
            role="group"
            aria-label={t("نوع المساحة", "Space type")}
          >
            {plans.map(({ icon: Icon, title }, i) => (
              <button
                type="button"
                key={title}
                aria-pressed={selected === i}
                onClick={() => choose(i)}
              >
                <Icon size={18} />
                {title}
              </button>
            ))}
          </div>
        </div>
        <figure>
          <img
            className="fade"
            loading="lazy"
            key={current.img}
            src={photo(current.img)}
            alt=""
          />
          <figcaption>
            <span>{t("تصوّر للمساحة", "Layout example")}</span>
            <b>{current.title}</b>
            <span dir="ltr">
              {number(selected + 1)} / {number(plans.length)}
            </span>
          </figcaption>
        </figure>
        <div className="folio-checklist">
          <ul className="space-y-3" aria-live="polite">
            {current.points.split("|").map((x) => (
              <li className="flex gap-3 items-start" key={x}>
                <Check size={18} className="mt-1.5" />
                {x}
              </li>
            ))}
          </ul>
          <fieldset>
            <legend>{t("خدمات إضافية اختيارية", "Optional support")}</legend>
            {options.map((option) => (
              <label key={option}>
                <input
                  type="checkbox"
                  checked={extras.includes(option)}
                  onChange={(event) =>
                    setExtras(
                      event.currentTarget.checked
                        ? [...extras, option]
                        : extras.filter((x) => x !== option),
                    )
                  }
                />
                {option}
              </label>
            ))}
          </fieldset>
          <button
            type="button"
            className="button"
            onClick={() =>
              onApply(
                [current.title, ...current.points.split("|"), ...extras].join(
                  "\n",
                ),
              )
            }
          >
            {t("أضف إلى الطلب", "Add to request")}
            <ArrowLeft size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
