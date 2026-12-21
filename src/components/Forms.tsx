import { useState, useEffect, useRef } from "react";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { useSite } from "./ui";
export function Form({
  initial = "general",
  plan = "",
  subject = "",
  switchable = false,
}: {
  initial?: string;
  plan?: string;
  subject?: string;
  switchable?: boolean;
}) {
  const { t, data } = useSite();
  const [type, select] = useState(initial);
  const [error, fail] = useState(""),
    [ref, success] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const details = useRef<HTMLTextAreaElement>(null);
  const previous = useRef("");
  useEffect(() => {
    if (!plan || !details.current) return;
    const el = details.current;
    const body = previous.current
      ? el.value.replace(previous.current, "").trim()
      : el.value.trim();
    el.value = [body, plan].filter(Boolean).join("\n");
    previous.current = plan;
    el.removeAttribute("aria-invalid");
    fail("");
    box.current?.scrollIntoView();
  }, [plan]);
  const org = t("اسم الجهة", "Organisation"),
    place = t("المنطقة المستهدفة", "Target area"),
    count = t("عدد المشاركين", "Participants"),
    time = t("الفترة المطلوبة", "Requested period");
  type Field = [string, string[]?];
  const services = data.services.map((s) => s.name);
  const requests: Record<string, [string, ...Field[]]> = {
    general: [
      t("استفسار عام", "General enquiry"),
      [t("موضوع الاستفسار", "Subject")],
    ],
    training: [
      t("التسجيل في برنامج", "Course registration"),
      [t("البرنامج", "Programme"), data.courses.map((x) => x.name)],
      [
        t("المستوى الحالي", "Current level"),
        t("مبتدئ|متوسط|متقدم", "Beginner|Intermediate|Advanced").split("|"),
      ],
    ],
    capacity: [
      t("طلب برنامج تدريبي مخصص", "Custom training request"),
      [org],
      [t("مجال التدريب", "Training area")],
      [place],
      [count],
    ],
    vocational: [
      t("طلب مشروع تدريب مهني", "Vocational project request"),
      [org],
      [place],
      [count],
      [t("الحرف المستهدفة", "Target trades")],
    ],
    consulting: [
      t("طلب استشارة", "Consultation request"),
      [org],
      [
        t("مجال الاستشارة", "Consulting area"),
        t(
          "التدريب|التطوير المؤسسي|تقييم الاحتياجات|تخطيط المشاريع",
          "Training|Institutional development|Needs assessment|Project planning",
        ).split("|"),
      ],
    ],
    equipment: [
      t("طلب تأجير معدات", "Equipment rental"),
      [t("المعدات", "Equipment"), data.equipment.map((x) => x.name)],
      [t("الكمية", "Quantity")],
      [time],
      [place],
    ],
    venues: [
      t("طلب حجز قاعة", "Room booking"),
      [t("نوع القاعة", "Room type"), data.venues.map((x) => x.name)],
      [count],
      [time],
    ],
    logistics: [
      t("طلب خدمات لوجستية", "Logistics request"),
      [org],
      [place],
      [t("الخدمة المطلوبة", "Service required")],
      [time],
    ],
    centres: [
      t("طلب تجهيز مركز تدريبي", "Training centre request"),
      [org],
      [place],
      [count],
      [time],
    ],
    quote: [
      t("طلب عرض فني ومالي", "Request a technical and financial proposal"),
      [org],
      [t("نوع الخدمة", "Service"), services],
      [time],
    ],
    partners: [
      t("طلب شراكة وتعاون", "Partnership request"),
      [org],
      [t("مجال التعاون", "Area of cooperation"), services],
    ],
    students: [
      t("طلب خدمة متدرب أو خريج", "Learner or alumni request"),
      [
        t("الخدمة", "Service"),
        t(
          "استفسار تدريبي|طلب إفادة|طلب شهادة|تطوير مهارات",
          "Training enquiry|Attendance letter|Certificate request|Skills development",
        ).split("|"),
      ],
      [t("اسم البرنامج", "Programme name")],
    ],
  };
  useEffect(() => {
    if (!switchable) return;
    function sync() {
      const key = location.hash.slice(1);
      if (Object.hasOwn(requests, key)) {
        select(key);
        success("");
        fail("");
        box.current?.scrollIntoView();
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [switchable]);
  const [title, ...fields] = requests[type];
  function scroll() {
    box.current?.scrollIntoView({ block: "start" });
  }
  return (
    <div ref={box} id="form" className="formbox">
      <h3>{title}</h3>
      <p className="note">
        <ShieldCheck size={20} />
        {t(
          "نموذج تجريبي. استخدم بيانات افتراضية، فلن يُرسل الطلب إلى الأكاديمية.",
          "Demo only. Use fictional details. No request will be sent to the Academy.",
        )}
      </p>
      {ref ? (
        <div className="result" role="status">
          <CheckCircle2 />
          <h3>{t("اكتمل الطلب التجريبي", "Demo request complete")}</h3>
          <strong>{ref}</strong>
          <p>
            {t(
              "يمكنك تجربة متابعة هذا الرقم من صفحة خدمات المتدربين في علامة التبويب نفسها.",
              "Try tracking this reference on the learner services page in the same tab.",
            )}
          </p>
          <button onClick={() => success("")} className="textlink">
            {t("طلب جديد", "New request")}
          </button>
        </div>
      ) : (
        <form
          key={type}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const fields = Array.from(
              e.currentTarget.querySelectorAll<HTMLInputElement>(
                "input,select,textarea",
              ),
            );
            const invalid = fields.find(
              (x) => !x.value.trim() || !x.validity.valid,
            );
            if (invalid) {
              fail(
                t(
                  "يرجى مراجعة الحقل المحدد وإدخال قيمة صحيحة. يتطلب الهاتف من 7 إلى 15 رقمًا.",
                  "Check the highlighted field. Use 7–15 digits for phone numbers.",
                ),
              );
              invalid.focus();
              invalid.setAttribute("aria-invalid", "true");
              return;
            }
            const code = "FLA-" + Math.floor(100000 + Math.random() * 900000);
            try {
              sessionStorage.setItem(code, "demo");
            } catch {}
            success(code);
            scroll();
          }}
          onChange={(e) => {
            fail("");
            e.target.removeAttribute("aria-invalid");
          }}
        >
          {switchable && (
            <label className="wide">
              {t("نوع الطلب", "Request type")}
              <select value={type} onChange={(e) => select(e.target.value)}>
                {Object.entries(requests).map(([k, [v]]) => (
                  <option value={k} key={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            {t("الاسم الكامل", "Full name")}
            <input required minLength={3} maxLength={90} autoComplete="off" />
          </label>
          <label>
            {t("رقم الهاتف", "Phone number")}
            <input
              type="tel"
              pattern="[+]?[0-9٠-٩]{7,15}"
              required
              dir="ltr"
              placeholder="+967"
              autoComplete="off"
            />
          </label>
          {fields.map(([name, options]) => (
            <label key={name} className={fields.length === 1 ? "wide" : ""}>
              {name}
              {options ? (
                <select
                  required
                  defaultValue={options.includes(subject) ? subject : ""}
                >
                  <option value="" disabled>
                    {t("اختر من القائمة", "Choose")}
                  </option>
                  {options.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              ) : name === count || name === t("الكمية", "Quantity") ? (
                <input type="number" min="1" required />
              ) : (
                <input required maxLength={120} />
              )}
            </label>
          ))}
          <label className="wide">
            {t("تفاصيل الطلب", "Request details")}
            <textarea ref={details} required maxLength={1500} rows={3} />
          </label>
          {error && (
            <strong className="wide text-red-800" role="alert">
              {error}
            </strong>
          )}
          <button className="button wide">
            {t("تقديم طلب تجريبي", "Submit demo request")}
            <ArrowLeft size={18} />
          </button>
        </form>
      )}
    </div>
  );
}
export function Track() {
  const { t } = useSite();
  const [status, set] = useState("");
  return (
    <div className="tracker">
      <h3>{t("متابعة طلب تجريبي", "Track a demo request")}</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const input = e.currentTarget.querySelector("input")!;
          try {
            set(
              sessionStorage.getItem(input.value.trim().toUpperCase()) ===
                "demo"
                ? t(
                    "اكتمل النموذج محليًا ولم يُرسل.",
                    "Form completed locally. No request sent.",
                  )
                : t(
                    "لم نجد طلبًا بهذا الرقم في علامة التبويب الحالية.",
                    "No matching reference in this tab.",
                  ),
            );
          } catch {
            set(t("التخزين غير متاح", "Storage unavailable"));
          }
        }}
      >
        <input
          aria-label={t("رقم الطلب", "Reference")}
          required
          placeholder="FLA-123456"
          dir="ltr"
        />
        <button className="button">{t("متابعة", "Track")}</button>
      </form>
      <p role="status">{status}</p>
    </div>
  );
}
