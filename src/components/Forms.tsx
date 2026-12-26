import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Copy,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import type { T } from "@/data/catalog";
import { useSite } from "./ui";
import { Orbit } from "./Orbit";

type Field = {
  key: string;
  label: string;
  options?: string[];
  placeholder?: string;
  kind?: "count" | "phone" | "notes";
};
type Request = { title: string; hint: string; fields: Field[] };

function useRequests(standalone: boolean): Record<string, Request> {
  const { data, t } = useSite();
  const org = { key: "org", label: t("اسم الجهة", "Organisation") };
  const place = {
    key: "place",
    label: t("المنطقة المستهدفة", "Target area"),
    placeholder: t("المحافظة والمديرية", "Governorate and district"),
  };
  const count: Field = {
    key: "count",
    label: t("عدد المشاركين", "Participants"),
    kind: "count",
  };
  const period = {
    key: "period",
    label: t("الفترة المطلوبة", "Requested period"),
    placeholder: t("تاريخ البدء والمدة", "Start date and duration"),
  };
  const services = data.services.map((s) => s.name);
  // Full pages ask for planning details while the embedded forms stay compact.
  const extra = (...fields: Field[]) => (standalone ? fields : []);
  return {
    general: {
      title: t("استفسار عام", "General enquiry"),
      hint: t(
        "ما الذي تودّ معرفته عن الأكاديمية أو خدماتها؟",
        "What would you like to know about the Academy or its services?",
      ),
      fields: [
        ...extra({
          key: "department",
          label: t("مجال الاستفسار", "Enquiry area"),
          options: t(
            "الدورات والبرامج|التعليم الإلكتروني|الخدمات المؤسسية|الشراكات|موضوع آخر",
            "Training programmes|E-learning|Institutional services|Partnerships|Other",
          ).split("|"),
        }),
        { key: "subject", label: t("موضوع الاستفسار", "Subject") },
      ],
    },
    training: {
      title: t("التسجيل في برنامج", "Course registration"),
      hint: t(
        "ما المهارة التي تريد اكتسابها؟ وما الوقت الأنسب لك؟",
        "What skill would you like to develop? When can you attend?",
      ),
      fields: [
        {
          key: "course",
          label: t("البرنامج", "Programme"),
          options: data.courses.map((x) => x.name),
        },
        {
          key: "level",
          label: t("المستوى الحالي", "Current level"),
          options: t(
            "مبتدئ|متوسط|متقدم",
            "Beginner|Intermediate|Advanced",
          ).split("|"),
        },
        ...extra({
          key: "schedule",
          label: t("الوقت المفضّل للتعلّم", "Preferred study time"),
          options: t(
            "صباحًا|بعد الظهر|مساءً|الوقت مرن",
            "Morning|Afternoon|Evening|Flexible",
          ).split("|"),
        }),
      ],
    },
    capacity: {
      title: t("طلب برنامج تدريبي مخصص", "Custom training request"),
      hint: t(
        "صف مهام الفريق والمهارات التي ترغب في تطويرها.",
        "Describe the team’s work and the skills you would like to improve.",
      ),
      fields: [
        org,
        { key: "topic", label: t("مجال التدريب", "Training area") },
        place,
        count,
        ...extra(period, {
          key: "format",
          label: t("نمط التدريب المفضّل", "Preferred format"),
          options: t(
            "حضوري|عن بُعد|مدمج|بحسب التوصية",
            "In person|Online|Blended|Open to recommendations",
          ).split("|"),
        }),
      ],
    },
    vocational: {
      title: t("طلب مشروع تدريب مهني", "Vocational project request"),
      hint: t(
        "من سيستفيد من التدريب؟ وما التجهيزات المتاحة للتطبيق العملي؟",
        "Who will attend? What equipment is available for practical work?",
      ),
      fields: [
        org,
        place,
        count,
        { key: "trades", label: t("الحرف المستهدفة", "Target trades") },
      ],
    },
    consulting: {
      title: t("طلب استشارة", "Consultation request"),
      hint: t(
        "ما التحدّي الذي تواجهه؟ وما القرار الذي تسعى لاتخاذه؟",
        "What challenge are you facing? What decision do you need to make?",
      ),
      fields: [
        org,
        {
          key: "area",
          label: t("مجال الاستشارة", "Consulting area"),
          options: t(
            "التدريب|التطوير المؤسسي|تقييم الاحتياجات|تخطيط المشاريع",
            "Training|Institutional development|Needs assessment|Project planning",
          ).split("|"),
        },
      ],
    },
    equipment: {
      title: t("طلب تأجير معدات", "Equipment rental"),
      hint: t(
        "اذكر المواصفات المطلوبة واحتياجات النقل والتركيب.",
        "Specify technical requirements, delivery and installation needs.",
      ),
      fields: [
        {
          key: "equipment",
          label: t("المعدات", "Equipment"),
          options: data.equipment.map((x) => x.name),
        },
        { key: "quantity", label: t("الكمية", "Quantity"), kind: "count" },
        period,
        place,
        ...extra(org, {
          key: "delivery",
          label: t("طريقة الاستلام", "Handover"),
          options: t(
            "استلام من الموقع|توصيل|توصيل وتركيب",
            "Collection|Delivery|Delivery and installation",
          ).split("|"),
        }),
      ],
    },
    venues: {
      title: standalone
        ? t("طلب قاعة وخدمات لوجستية", "Venues and logistics")
        : t("طلب حجز قاعة", "Room booking"),
      hint: t(
        "صف نوع الفعالية، وتوزيع المقاعد، وتجهيزات العرض المطلوبة.",
        "Describe the event, seating layout and presentation equipment needed.",
      ),
      fields: [
        {
          key: "room",
          label: t("نوع القاعة", "Room type"),
          options: [
            ...data.venues.map((x) => x.name),
            ...(standalone ? [t("لديّ موقع خاص", "I have a venue")] : []),
          ],
        },
        count,
        period,
        ...extra(place, org, {
          key: "support",
          label: t("الخدمات المساندة", "Event support"),
          options: t(
            "تجهيز القاعة فقط|دعم تقني|نقل وتوريد|استقبال وتنظيم|أكثر من خدمة",
            "Room setup only|Technical support|Transport and supplies|Reception and coordination|Multiple services",
          ).split("|"),
        }),
      ],
    },
    logistics: {
      title: t("طلب خدمات لوجستية", "Logistics request"),
      hint: t(
        "حدّد مواقع التنفيذ والكميات ومواعيد التسليم المقترحة.",
        "List delivery locations, quantities and proposed deadlines.",
      ),
      fields: [
        org,
        place,
        { key: "service", label: t("الخدمة المطلوبة", "Service required") },
        period,
      ],
    },
    centres: {
      title: t("طلب تجهيز مركز تدريبي", "Training centre request"),
      hint: t(
        "صف الموقع، وعدد القاعات، والتجهيزات المطلوبة لكل مساحة.",
        "Describe the site, number of rooms and what each space needs.",
      ),
      fields: [
        org,
        place,
        count,
        period,
        ...extra(
          {
            key: "site",
            label: t("حالة الموقع", "Site status"),
            options: t(
              "موقع جاهز للتجهيز|موقع يحتاج إلى معاينة|نحتاج إلى اختيار موقع",
              "Ready for setup|Requires a site visit|Help finding a site",
            ).split("|"),
          },
          {
            key: "scope",
            label: t("الخدمة المطلوبة", "Scope of work"),
            options: t(
              "تجهيز المركز|تشغيل المركز|التجهيز والتشغيل",
              "Setup|Operation|Setup and operation",
            ).split("|"),
          },
        ),
      ],
    },
    quote: {
      title: t(
        "طلب عرض فني ومالي",
        "Request a technical and financial proposal",
      ),
      hint: t(
        "اذكر نطاق العمل والمخرجات المتوقعة وآخر موعد لاستلام العرض.",
        "Describe the scope, expected deliverables and proposal deadline.",
      ),
      fields: [
        org,
        {
          key: "service",
          label: t("نوع الخدمة", "Service"),
          options: services,
        },
        period,
        ...extra(place, {
          key: "deadline",
          label: t("موعد استلام العرض", "Proposal deadline"),
          placeholder: t(
            "التاريخ المطلوب أو أقرب وقت",
            "Preferred date or earliest possible",
          ),
        }),
      ],
    },
    partners: {
      title: t("طلب شراكة وتعاون", "Partnership request"),
      hint: t(
        "ما هدف الشراكة؟ وما الدور المقترح لكل جهة؟",
        "What is the aim of the partnership? What would each party contribute?",
      ),
      fields: [
        org,
        {
          key: "area",
          label: t("مجال التعاون", "Area of cooperation"),
          options: services,
        },
      ],
    },
    students: {
      title: t("طلب خدمة متدرب أو خريج", "Learner or alumni request"),
      hint: t(
        "حدّد ما تحتاجه ووقت التحاقك بالبرنامج، دون أرقام هوية أو بيانات شخصية.",
        "State what you need and when you attended. Leave out personal data and ID numbers.",
      ),
      fields: [
        {
          key: "service",
          label: t("الخدمة", "Service"),
          options: t(
            "استفسار تدريبي|طلب إفادة|طلب شهادة|تطوير مهارات",
            "Training enquiry|Attendance letter|Certificate request|Skills development",
          ).split("|"),
        },
        { key: "course", label: t("اسم البرنامج", "Programme name") },
      ],
    },
  };
}

// Arabic-Indic and Persian numerals share their last hexadecimal digit.
const digits = (value: string) =>
  value.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15));

function validate(field: Field, raw: string, t: T) {
  const value = digits(raw.trim());
  if (!value)
    return field.options
      ? t("اختر من القائمة.", "Choose an option.")
      : t("هذا الحقل مطلوب.", "This field is required.");
  if (field.key === "name" && value.replace(/[^\p{L}]/gu, "").length < 3) {
    return t(
      "اكتب الاسم بثلاثة أحرف على الأقل.",
      "Enter a name with at least three letters.",
    );
  }
  if (
    field.kind === "phone" &&
    !/^\+?\d{7,15}$/.test(value.replace(/[\s()-]/g, ""))
  ) {
    return t(
      "أدخل رقم هاتف من 7 إلى 15 رقمًا.",
      "Enter a phone number with 7 to 15 digits.",
    );
  }
  if (field.kind === "count" && (!/^\d+$/.test(value) || Number(value) < 1)) {
    return t(
      "أدخل عددًا صحيحًا أكبر من صفر.",
      "Enter a whole number greater than zero.",
    );
  }
  if (field.kind === "notes" && raw.length > 1500)
    return t(
      "اختصر التفاصيل إلى 1500 حرف.",
      "Limit your notes to 1,500 characters.",
    );
  return "";
}

function RequestField({
  field,
  value,
  change,
  error,
  announce,
  wide,
}: {
  field: Field;
  value: string;
  change: (value: string) => void;
  error: string;
  announce: boolean;
  wide: boolean;
}) {
  const { t } = useSite();
  const { key, label, kind, options, placeholder } = field;
  const Icon = key === "name" ? UserRound : kind === "phone" ? Phone : null;
  const control = {
    id: "field-" + key,
    value,
    required: true,
    placeholder,
    "aria-invalid": !!error,
    "aria-describedby": error ? "error-" + key : undefined,
    onChange: (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => change(e.target.value),
  };
  return (
    <div className={wide ? "request-field full" : "request-field"}>
      <div className="field-label">
        <label htmlFor={control.id}>{label}</label>
        {kind === "notes" && <small dir="ltr">{value.length} / 1500</small>}
      </div>
      <div className={Icon ? "field-control identified" : "field-control"}>
        {Icon && <Icon size={17} aria-hidden />}
        {options ? (
          <>
            <select {...control} title={value || undefined}>
              <option value="" disabled>
                {t("اختر من القائمة", "Choose an option")}
              </option>
              {options.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <ChevronDown size={17} aria-hidden />
          </>
        ) : kind === "notes" ? (
          <textarea {...control} maxLength={1500} rows={3} />
        ) : (
          <input
            {...control}
            type={kind === "phone" ? "tel" : "text"}
            dir={kind === "phone" ? "ltr" : undefined}
            inputMode={kind === "count" ? "numeric" : undefined}
            maxLength={kind === "phone" ? 26 : kind === "count" ? 9 : 120}
          />
        )}
      </div>
      {error && (
        <small
          id={"error-" + key}
          className="field-error"
          role={announce ? "alert" : undefined}
        >
          <CircleAlert size={15} />
          {error}
        </small>
      )}
    </div>
  );
}

type Receipt = { code: string; saved: boolean };

function Confirmation({
  receipt,
  restart,
}: {
  receipt: Receipt;
  restart: () => void;
}) {
  const { t, url, id } = useSite();
  const [copyState, setCopyState] = useState<"ready" | "copied" | "manual">(
    "ready",
  );
  const { code, saved } = receipt;
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }
  return (
    <div className="result" role="status">
      <CheckCircle2 size={42} />
      <h3>{t("اكتمل الطلب التجريبي", "Demo request complete")}</h3>
      <p>
        {t(
          "لم تُرسل بياناتك إلى الأكاديمية.",
          "No details were sent to the Academy.",
        )}
      </p>
      {saved ? (
        <>
          <div className="receipt">
            <strong dir="ltr">{code}</strong>
            <button type="button" onClick={copy}>
              {copyState === "copied" ? (
                <Check size={17} />
              ) : (
                <Copy size={17} />
              )}
              {copyState === "copied" && t("نُسخ الرقم", "Copied")}
              {copyState === "manual" &&
                t(
                  "حدّد الرقم لنسخه يدويًا",
                  "Select the code to copy it manually",
                )}
              {copyState === "ready" && t("نسخ الرقم", "Copy reference")}
            </button>
          </div>
          <p>
            {t(
              "انسخ الرقم لمتابعة الطلب قبل إغلاق علامة التبويب هذه.",
              "Copy this reference to track your demo request before closing this tab.",
            )}
          </p>
          <a
            className="button"
            href={id === "students" ? "#tracking" : url("students#tracking")}
          >
            {t("متابعة الطلب", "Track request")}
            <ArrowLeft size={18} />
          </a>
        </>
      ) : (
        <p>
          {t(
            "تعذّر حفظ رقم المتابعة لأن تخزين الجلسة غير متاح في المتصفح.",
            "Tracking is unavailable because this browser disabled session storage.",
          )}
        </p>
      )}
      <button type="button" className="start-over" onClick={restart}>
        <RotateCcw size={16} />
        {t("طلب جديد", "New request")}
      </button>
    </div>
  );
}

export function Form({
  initial = "general",
  plan = "",
  subject = "",
  switchable = false,
  standalone = false,
}: {
  initial?: string;
  plan?: string;
  subject?: string;
  switchable?: boolean;
  standalone?: boolean;
}) {
  const { t } = useSite();
  const requests = useRequests(standalone);
  const [type, select] = useState(initial);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const previousPlan = useRef("");
  function reset(type: string, keepContact = false) {
    select(type);
    setReceipt(null);
    setSubmitted(false);
    setAnswers((current): Record<string, string> =>
      keepContact
        ? { name: current.name ?? "", phone: current.phone ?? "" }
        : { notes: plan },
    );
  }
  useEffect(() => {
    if (!plan) return;
    const old = previousPlan.current;
    previousPlan.current = plan;
    setReceipt(null);
    setAnswers((current) => {
      const notes = (current.notes ?? "").replace(old, "").trim();
      return { ...current, notes: [notes, plan].filter(Boolean).join("\n") };
    });
  }, [plan]);
  useEffect(() => {
    if (!switchable) return;
    function sync() {
      const key = location.hash.slice(1);
      if (Object.hasOwn(requests, key)) {
        reset(key, true);
        box.current?.scrollIntoView();
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [switchable]);

  const request = requests[type];
  const fields: Field[] = [
    { key: "name", label: t("الاسم الكامل", "Full name") },
    {
      key: "phone",
      label: t("رقم الهاتف", "Phone number"),
      kind: "phone",
      placeholder: "+967",
    },
    ...request.fields,
    {
      key: "notes",
      label: t("تفاصيل الطلب", "Request details"),
      kind: "notes",
      placeholder: request.hint,
    },
  ];
  const valueOf = (field: Field) =>
    answers[field.key] ?? (field.options?.includes(subject) ? subject : "");
  const errors = fields.map((field) => validate(field, valueOf(field), t));
  const firstError = errors.findIndex(Boolean);
  const completed = errors.filter((error) => !error).length;
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    if (firstError !== -1) {
      document.getElementById("field-" + fields[firstError].key)?.focus();
      return;
    }
    // The reference is the only value retained. No contact information leaves this form.
    const code = "FLA-" + Math.floor(100000 + Math.random() * 900000);
    let saved = false;
    try {
      sessionStorage.setItem(code, "demo");
      saved = true;
    } catch {}
    setAnswers({});
    setReceipt({ code, saved });
    box.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView();
  }
  return (
    <div ref={box} id="form" className="formbox" tabIndex={-1}>
      <div
        className={
          "request-heading" + (switchable && !receipt ? " choose-type" : "")
        }
      >
        <Orbit />
        <div>
          <span>
            {switchable && !receipt
              ? t("اختر نوع الطلب", "Choose request type")
              : t("نموذج تجريبي", "Demo form")}
          </span>
          {standalone ? (
            <h2>{t("بيانات الطلب", "Complete the form")}</h2>
          ) : (
            <h3>{request.title}</h3>
          )}
        </div>
        {standalone && !receipt && (
          <div className="enquiry-completion">
            <bdi dir="ltr">
              {completed} / {fields.length}
            </bdi>
            <progress
              value={completed}
              max={fields.length}
              aria-label={t("الحقول المكتملة", "Completed fields")}
            />
          </div>
        )}
        {switchable && !receipt && (
          <>
            <ChevronDown size={20} aria-hidden />
            <select
              aria-label={t("نوع الطلب", "Request type")}
              value={type}
              onChange={(e) => {
                const key = e.target.value;
                reset(key, true);
                window.history.replaceState(
                  window.history.state,
                  "",
                  "#" + key,
                );
              }}
            >
              {Object.entries(requests).map(([k, v]) => (
                <option value={k} key={k}>
                  {v.title}
                </option>
              ))}
            </select>
          </>
        )}
      </div>
      {receipt ? (
        <Confirmation
          receipt={receipt}
          restart={() => {
            reset(type);
            box.current?.focus({ preventScroll: true });
          }}
        />
      ) : (
        <form autoComplete="off" noValidate onSubmit={submit}>
          <div className="form-privacy full">
            <ShieldCheck size={20} />
            {t(
              "للتجربة فقط. استخدم بيانات افتراضية، فالطلب لن يُرسل إلى الأكاديمية.",
              "Demo only. Use fictional details. No request will be sent to the Academy.",
            )}
          </div>
          {fields.map((field, i) => (
            <RequestField
              key={field.key}
              field={field}
              value={valueOf(field)}
              change={(value) =>
                setAnswers((old) => ({ ...old, [field.key]: value }))
              }
              error={submitted ? errors[i] : ""}
              announce={i === firstError}
              wide={
                field.kind === "notes" ||
                (i === fields.length - 2 && i % 2 === 0)
              }
            />
          ))}
          <button type="submit" className="button full">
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
  const [status, set] = useState<
    "found" | "missing" | "invalid" | "unavailable" | ""
  >("");
  return (
    <div className="tracker" id="tracking">
      <h3>{t("متابعة طلب تجريبي", "Track a demo request")}</h3>
      <label htmlFor="demo-reference">
        {t(
          "أدخل رقم الطلب الذي حصلت عليه في علامة التبويب هذه.",
          "Enter the reference created in this tab.",
        )}
      </label>
      <form
        noValidate
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          const input = e.currentTarget.querySelector("input")!;
          const code = digits(input.value.trim().toUpperCase());
          if (!/^FLA-\d{6}$/.test(code)) {
            set("invalid");
            input.focus();
            return;
          }
          try {
            set(sessionStorage.getItem(code) === "demo" ? "found" : "missing");
          } catch {
            set("unavailable");
          }
        }}
      >
        <input
          id="demo-reference"
          required
          placeholder="FLA-123456"
          dir="ltr"
          onChange={() => set("")}
          maxLength={16}
          aria-invalid={status === "missing" || status === "invalid"}
          aria-describedby="tracking-message"
        />
        <button className="button">
          <Search size={17} />
          {t("متابعة", "Track")}
        </button>
      </form>
      <p role="status" className={status} id="tracking-message">
        {status === "invalid" && (
          <>
            <CircleAlert size={18} />
            {t("أدخل رقمًا بصيغة", "Enter a code in this format")}{" "}
            <bdi dir="ltr">FLA-123456</bdi>
          </>
        )}
        {status === "found" && (
          <>
            <CheckCircle2 size={18} />
            {t(
              "اكتمل النموذج محليًا ولم يُرسل.",
              "Form completed locally. No request was sent.",
            )}
          </>
        )}
        {status === "missing" && (
          <>
            <CircleAlert size={18} />
            {t(
              "لم نجد طلبًا بهذا الرقم في علامة التبويب الحالية.",
              "No matching reference in this tab.",
            )}
          </>
        )}
        {status === "unavailable" &&
          t(
            "تخزين الجلسة غير متاح في المتصفح.",
            "Session storage is unavailable in this browser.",
          )}
      </p>
    </div>
  );
}
