"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleDashed,
  Download,
  Eye,
  FileText,
  FolderOpen,
  ImageIcon,
  Languages,
  Pencil,
  Plus,
  Save,
  Search,
  SearchCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { platformUrl, tel, topics, type Entry, type T } from "@/data/catalog";
import { requestPages } from "@/data/requestPages";
import { language, photo } from "../shared";
import "@/app/admin-content.css";

// Only overrides are stored. The public catalog is never read from local storage.
const storageKey = "fla-v2-content";
type Locale = "ar" | "en";
type Pair = Record<Locale, string>;
type Copy = {
  title: string;
  summary: string;
  body: string;
  category: string;
  audience: string;
  requirements: string;
  date: string;
  seoTitle: string;
  description: string;
};
type Item = {
  id: string;
  group: string;
  route?: string;
  published: boolean;
  image: string;
  ar: Copy;
  en: Copy;
  kind?: "course" | "diploma";
  online?: boolean;
  registration?: string;
  noIndex?: boolean;
};
type Settings = {
  name: Pair;
  motto: Pair;
  address: Pair;
  logo: string;
  learningLogo: string;
  phone: string;
  email: string;
  platform: string;
};
type Asset = {
  key: string;
  name: string;
  alt: Pair;
  data?: string;
  bytes?: number;
};
type Store = {
  items: Item[];
  assets: Asset[];
  settings: Settings;
};
type Props = { section: string; en: boolean; canEdit: boolean };
type Workspace = Props & {
  t: T;
  locale: Locale;
  items: Item[];
  assets: Asset[];
  settings: Settings;
  commit: (change: Partial<Store>, message: string) => boolean;
};
const fields = (t: T): Record<string, string> => ({
  pages: t("صفحة", "Page"),
  courses: t("برنامج تدريبي", "Training programme"),
  services: t("خدمة", "Service"),
  projects: t("مشروع", "Project"),
  trainers: t("مدرّب", "Trainer"),
  partners: t("شريك", "Partner"),
  news: t("مقال أو خبر", "Article or news story"),
});

const sources = { ar: language(false, ""), en: language(true, "") };
const pageInfo: Record<string, [string, string, string]> = {
  "": [
    "campus",
    "أكاديمية فيوتشر ليدرز للتدريب والتأهيل والاستشارات في عدن.",
    "Training, professional development and consulting at Future Leaders Academy in Aden.",
  ],
  training: [
    "class",
    "استكشف الدورات والدبلومات واختر ما يناسب هدفك المهني.",
    "Find a course or diploma that fits your professional goals.",
  ],
  learning: [
    "online",
    "تعرّف إلى خيارات الدراسة من المنزل وبرامج التعلّم عن بُعد.",
    "Explore study options from home and online training programmes.",
  ],
  services: [
    "team",
    "خدمات التدريب والاستشارات والدعم اللوجستي للمنظمات والمؤسسات.",
    "Training, consulting and logistics for organisations.",
  ],
  projects: [
    "field",
    "مشاريع التدريب المهني والتمكين الاقتصادي في اليمن.",
    "Vocational training and economic empowerment projects in Yemen.",
  ],
  news: [
    "speaking",
    "أخبار الأنشطة ومقالات عملية للمتدرّبين وفرق العمل.",
    "Activity reports and practical articles for learners and teams.",
  ],
  about: [
    "aden",
    "تعرّف إلى الأكاديمية ومجالات عملها وخبراتها.",
    "Discover the Academy’s work and experience.",
  ],
  experts: [
    "mentor",
    "استكشف مجالات التدريب والبرامج المرتبطة بكل تخصص.",
    "Explore training specialisms and their associated programmes.",
  ],
  students: [
    "advisor",
    "دليل خدمات المتدرّبين والخرّيجين من التسجيل إلى متابعة الطلب.",
    "Learner and alumni services from registration to follow-up.",
  ],
  partners: [
    "partner",
    "فرص التعاون في تصميم البرامج وتنفيذ المشاريع.",
    "Opportunities to collaborate on programme design and delivery.",
  ],
  contact: [
    "advisor",
    "تواصل مع الأكاديمية في البريقة، عدن.",
    "Contact the Academy in Al Buraiqah, Aden.",
  ],
  request: [
    "meeting",
    "اختر نوع الخدمة وحدّد احتياجات مشروعك.",
    "Choose a service and describe your project requirements.",
  ],
  "request/training": [
    "class",
    "اختر البرنامج وحدّد مستواك وطريقة التدريب المناسبة لك.",
    "Select your programme, experience level and preferred delivery format.",
  ],
  "request/general": [
    "advisor",
    "اكتب استفسارك واختر وسيلة التواصل المناسبة لك.",
    "Describe your enquiry and choose your preferred contact method.",
  ],
  "request/capacity": [
    "team",
    "حدّد احتياجات مؤسستك التدريبية والفئات المستهدفة.",
    "Describe your organisation’s training needs and intended audience.",
  ],
  "request/equipment": [
    "warehouse",
    "حدّد نوع المعدات والكميات المطلوبة وفترة التأجير.",
    "Specify the equipment, quantities and rental period.",
  ],
  "request/venues": [
    "hall",
    "حدّد موقع الفعالية وعدد الحضور والتجهيزات اللازمة.",
    "Enter the event location, attendance and equipment requirements.",
  ],
  "request/centres": [
    "field",
    "صف احتياجات موقع التدريب المؤقت ومدة تشغيله.",
    "Outline site requirements and the planned period of operation.",
  ],
  "request/quote": [
    "meeting",
    "اختر الخدمة وأضف التفاصيل اللازمة لإعداد عرض السعر.",
    "Choose the service and include the information needed to prepare a quote.",
  ],
  privacy: [
    "laptop",
    "كيف يتعامل الموقع مع معلومات الزوّار.",
    "How the website handles visitor information.",
  ],
  terms: [
    "board",
    "شروط تصفّح الموقع واستخدام محتوياته.",
    "Terms for browsing and using the website.",
  ],
};
const sectionFor: Record<string, string> = {
  training: "courses",
  services: "services",
  equipment: "services",
  venues: "services",
  projects: "projects",
  experts: "trainers",
  news: "news",
};
function copy(title = "", summary = "", entry?: Entry): Copy {
  return {
    title,
    summary,
    body: entry?.items.join("\n\n") ?? "",
    category: entry?.category ?? "",
    date: entry?.date ?? "",
    audience:
      entry && ["projects", "services", "training"].includes(entry.group)
        ? entry.target
        : "",
    requirements: entry?.req ?? "",
    seoTitle: "",
    description: "",
  };
}
function initialItems(): Item[] {
  const pages = ["", ...topics, ...Object.keys(requestPages)].map(
    (route): Item => {
      const [image, ar, en] = pageInfo[route] ?? ["campus", "", ""];
      return {
        id: "page:" + route,
        group: "pages",
        route,
        image,
        published: true,
        ar: copy(sources.ar.titles[route], ar),
        en: copy(sources.en.titles[route], en),
      };
    },
  );
  const entries = new Map(sources.en.data.all.map((x) => [x.id, x]));
  for (const entry of sources.ar.data.all) {
    const english = entries.get(entry.id);
    if (!english) continue;
    pages.push({
      id: entry.id,
      route: entry.id,
      group: sectionFor[entry.group] ?? "pages",
      image: entry.img,
      published: true,
      ar: copy(entry.name, entry.intro, entry),
      en: copy(english.name, english.intro, english),
      ...(entry.group === "training" && {
        kind: english.kind === "Diploma" ? "diploma" : "course",
        online: english.mode === sources.en.data.online,
        registration: "",
      }),
    });
  }
  // No unverified partner organisations or affiliations.
  pages.push({
    id: "sample:partner",
    group: "partners",
    published: false,
    image: "partner",
    ar: copy(
      "نموذج جهة شريكة",
      "ملف تجريبي لتوضيح مجال الشراكة والمشاريع المشتركة بعد اعتماد بيانات الجهة.",
    ),
    en: copy(
      "Example partner profile",
      "A draft for describing the partnership and joint projects once the organisation has approved its details.",
    ),
  });
  return pages;
}
const defaults = initialItems();
const originalImages = [
  "academy-logo",
  "learning-logo",
  ...new Set([
    ...defaults.map((item) => item.image),
    "hero",
    "power",
    "solar",
    "planning",
    "lab",
    "advisor",
    "mentor",
  ]),
].map((key): Asset => {
  const match = defaults.find((x) => x.image === key);
  const logo =
    key === "academy-logo"
      ? ["شعار الأكاديمية", "Academy logo"]
      : key === "learning-logo"
        ? ["شعار منصة التعليم", "Learning platform logo"]
        : null;
  return {
    key,
    name: key + ".webp",
    alt: {
      ar: logo?.[0] ?? match?.ar.title ?? "",
      en: logo?.[1] ?? match?.en.title ?? "",
    },
  };
});
const initialStore: Store = {
  items: [],
  assets: [],
  settings: {
    name: {
      ar: "أكاديمية فيوتشر ليدرز للتدريب والتأهيل والاستشارات",
      en: sources.en.brand,
    },
    address: { ar: sources.ar.address, en: sources.en.address },
    motto: { ar: "مكان وإنسان", en: "People and place" },
    logo: "academy-logo",
    learningLogo: "learning-logo",
    phone: tel,
    email: "",
    platform: platformUrl ?? "",
  },
};
function matches(values: string[], query: string) {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/[\u0640\u064b-\u065f]/g, "")
      .replace(/[أإآ]/g, "ا")
      .trim();
  return normalize(values.join(" ")).includes(normalize(query));
}
function isUrl(value: string) {
  if (!value) return true;
  try {
    const u = new URL(value);
    return (
      /^https:\/\/[^\s]+$/i.test(value) &&
      !!u.hostname &&
      !u.username &&
      !u.password
    );
  } catch {
    return false;
  }
}
function isPDF(asset: Asset) {
  return asset.data?.startsWith("data:application/pdf;base64,") ?? false;
}
function downloadName(asset: Asset) {
  const suffix = isPDF(asset)
    ? "pdf"
    : asset.data?.startsWith("data:image/jpeg;")
      ? "jpg"
      : asset.data?.startsWith("data:image/png;")
        ? "png"
        : "webp";
  return asset.name.replace(/\.(?:png|webp|jpe?g|pdf)$/i, "") + "." + suffix;
}
function imageSrc(asset?: Asset) {
  if (!asset) return undefined;
  if (asset.data)
    return /^data:image\/(jpeg|png|webp);base64,/.test(asset.data)
      ? asset.data
      : undefined;
  if (originalImages.some((x) => x.key === asset.key)) return photo(asset.key);
}
function readStore(): Store {
  const raw = window.localStorage.getItem(storageKey);
  if (!raw) return initialStore;
  const data = JSON.parse(raw) as Store;
  if (
    !Array.isArray(data.items) ||
    !data.items.every(
      (x) =>
        typeof x?.id === "string" &&
        typeof x?.ar?.title === "string" &&
        typeof x?.en?.title === "string",
    ) ||
    !Array.isArray(data.assets) ||
    !data.assets.every(
      (x) =>
        typeof x?.key === "string" &&
        typeof x?.name === "string" &&
        typeof x.alt?.ar === "string" &&
        typeof x.alt?.en === "string" &&
        (x.data === undefined || typeof x.data === "string"),
    ) ||
    !data.settings?.name ||
    !data.settings.address ||
    !data.settings.motto
  )
    throw new Error("Invalid demo data");
  return data;
}

export function Content(props: Props) {
  const { section, en, canEdit } = props;
  const locale = en ? "en" : "ar";
  const { t } = sources[locale];
  const [store, setStore] = useState(initialStore);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    function refresh() {
      try {
        setStore(readStore());
        setFailed(false);
      } catch {
        setFailed(true);
      }
      setReady(true);
    }
    refresh();
    const sync = (event: StorageEvent) => {
      if (!event.key || event.key === storageKey) refresh();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    setMessage("");
  }, [section, en, canEdit]);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [message]);
  const items = useMemo(() => {
    const known = new Set(defaults.map((x) => x.id));
    return [
      ...store.items.filter((x) => !known.has(x.id)),
      ...defaults.map((x) => store.items.find((y) => y.id === x.id) ?? x),
    ];
  }, [store.items]);
  const assets = useMemo(
    () => [
      ...store.assets.filter((x) => !!x.data),
      ...originalImages.map(
        (x) => store.assets.find((y) => y.key === x.key) ?? x,
      ),
    ],
    [store.assets],
  );
  function commit(change: Partial<Store>, notice: string) {
    if (!canEdit || failed) return false;
    const next = { ...store, ...change };
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      return false;
    }
    setStore(next);
    setMessage(notice);
    return true;
  }
  const shared: Workspace = {
    ...props,
    locale,
    t,
    items,
    assets,
    settings: store.settings,
    canEdit: canEdit && !failed,
    commit,
  };
  if (!ready)
    return (
      <div className="cms-root" role="status">
        {t("جارٍ تحميل المحتوى…", "Loading content…")}
      </div>
    );
  return (
    <div className="cms-root" key={section + locale + canEdit}>
      {failed && (
        <Alert>
          {t(
            "تعذّر فتح التخزين المحلي. يمكنك تصفّح المحتوى للقراءة فقط.",
            "Local storage is unavailable. Content is read-only.",
          )}
        </Alert>
      )}
      {section === "settings" ? (
        <Preferences {...shared} />
      ) : section === "media" ? (
        <Media {...shared} />
      ) : (
        <Library {...shared} />
      )}
      <div role="status" className="cms-toast">
        {message && (
          <>
            <CheckCircle2 size={18} />
            {message}
          </>
        )}
      </div>
    </div>
  );
}
function Alert({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="cms-alert">
      <CircleAlert size={17} />
      {children}
    </div>
  );
}
function storageWarning(t: T) {
  return t(
    "تعذّر الحفظ. تحقّق من مساحة التخزين المحلي وإعدادات المتصفّح.",
    "Could not save. Check local storage space and browser settings.",
  );
}
function Dialog({
  t,
  title,
  onClose,
  children,
}: {
  t: T;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className="cms-dialog"
      aria-labelledby={id}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="cms-dialog-head">
        <h2 id={id}>{title}</h2>
        <button
          type="button"
          className="cms-icon"
          aria-label={t("إغلاق", "Close")}
          onClick={onClose}
        >
          <X size={19} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
function LanguagesBar({
  value,
  onChange,
}: {
  value: Locale;
  onChange: (v: Locale) => void;
}) {
  return (
    <div className="cms-langs" dir="ltr">
      <Languages size={16} />
      <button
        type="button"
        lang="ar"
        aria-pressed={value === "ar"}
        onClick={() => onChange("ar")}
      >
        العربية
      </button>
      <button
        type="button"
        lang="en"
        aria-pressed={value === "en"}
        onClick={() => onChange("en")}
      >
        English
      </button>
    </div>
  );
}
function SearchBox({
  value,
  set,
  t,
}: {
  value: string;
  set: (s: string) => void;
  t: T;
}) {
  const label = t("بحث بالاسم أو التصنيف", "Search by name or category");
  return (
    <label className="cms-search">
      <Search size={18} />
      <input
        type="search"
        aria-label={label}
        value={value}
        placeholder={label}
        onChange={(e) => set(e.target.value)}
      />
    </label>
  );
}
function IconButton({
  name,
  children,
  onClick,
}: {
  name: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={name}
      aria-label={name}
      onClick={onClick}
      className="cms-icon"
    >
      {children}
    </button>
  );
}
function Empty({ t }: { t: T }) {
  return (
    <div className="cms-empty">
      <FolderOpen size={30} />
      <h3>{t("لا توجد نتائج مطابقة", "No matching results")}</h3>
      <p>
        {t(
          "جرّب كلمة أخرى أو غيّر التصفية.",
          "Try another keyword or change your filters.",
        )}
      </p>
    </div>
  );
}
function Tabs({
  list,
  value,
  set,
}: {
  list: Record<string, string>;
  value: string;
  set: (key: string) => void;
}) {
  return (
    <div className="cms-tabs">
      {Object.entries(list).map(([k, label]) => (
        <button
          type="button"
          key={k}
          aria-pressed={value === k}
          onClick={() => set(k)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
function TextField({
  label,
  value,
  set,
  rows = 0,
  maxLength = 200,
  dir,
  placeholder = "",
  type = "text",
}: {
  label: string;
  value: string;
  set: (v: string) => void;
  rows?: number;
  maxLength?: number;
  dir?: "rtl" | "ltr";
  placeholder?: string;
  type?: string;
}) {
  const props = {
    value,
    dir,
    maxLength,
    placeholder,
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) =>
      set(e.target.value),
  };
  return (
    <label className="cms-field">
      <span>{label}</span>
      {rows ? (
        <textarea {...props} rows={rows} />
      ) : (
        <input {...props} type={type} />
      )}
    </label>
  );
}
function AssetPicker({
  assets,
  value,
  set,
  label,
  locale,
}: {
  assets: Asset[];
  value: string;
  set: (v: string) => void;
  label: string;
  locale: Locale;
}) {
  return (
    <label className="cms-field">
      <span>{label}</span>
      <span className="cms-picker">
        <img alt="" src={imageSrc(assets.find((x) => x.key === value))} />
        <select value={value} onChange={(e) => set(e.target.value)}>
          {assets
            .filter((a) => !isPDF(a))
            .map((a) => (
              <option value={a.key} key={a.key}>
                {a.alt[locale] || a.name}
              </option>
            ))}
        </select>
      </span>
    </label>
  );
}

function headline(item: Item, locale: Locale) {
  return item[locale].title || item[locale === "ar" ? "en" : "ar"].title;
}
function seoText(item: Item, locale: Locale) {
  const local = item[locale];
  return {
    title: local.seoTitle || local.title,
    description: local.description || local.summary,
  };
}
function demoId() {
  // Some local review hosts lack secure-context APIs.
  return (
    crypto.randomUUID?.() ??
    crypto.getRandomValues(new Uint32Array(4)).join("-")
  );
}
function newItem(section: string): Item {
  return {
    id: "new:" + demoId(),
    group: section,
    published: false,
    image:
      (
        {
          courses: "class",
          services: "team",
          projects: "field",
          trainers: "mentor",
          partners: "partner",
          news: "meeting",
        } as Record<string, string>
      )[section] ?? "campus",
    ar: copy(),
    en: copy(),
    ...(section === "courses" && {
      kind: "course",
      online: false,
      registration: "",
    }),
  };
}
function Library(props: Workspace) {
  const { t, section, items, locale, assets, canEdit, commit, en } = props;
  const seo = section === "seo";
  const labels = fields(t);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [editor, setEditor] = useState<{ draft: Item; tab: string } | null>(
    null,
  );
  const [error, setError] = useState("");
  const pool = seo ? items : items.filter((x) => x.group === section);
  const found = pool.filter((x) => {
    if (
      (filter === "draft" && x.published) ||
      (filter === "published" && !x.published)
    )
      return false;
    if (filter === "translation" && x.ar.title && x.en.title) return false;
    if (
      (filter === "noindex" && !x.noIndex) ||
      (filter === "indexed" && x.noIndex)
    )
      return false;
    if (
      (filter === "online" && !x.online) ||
      (filter === "onsite" && x.online) ||
      (filter === "diploma" && x.kind !== "diploma")
    )
      return false;
    return matches(
      [
        x.ar.title,
        x.en.title,
        x.ar.category,
        x.en.category,
        x.route ?? "",
        x.ar.seoTitle,
        x.en.seoTitle,
      ],
      query,
    );
  });
  const current = Math.min(page, Math.max(0, Math.ceil(found.length / 8) - 1));
  const display = found.slice(current * 8, current * 8 + 8);
  function persist(item: Item) {
    const ok = commit(
      {
        items: [
          item,
          ...items.filter((x) => x.id !== item.id && !defaults.includes(x)),
        ],
      },
      item.published
        ? t("حُفظت التغييرات في المعاينة المحلية", "Saved in the local preview")
        : t("حُفظت المسودة محليًا", "Draft saved locally"),
    );
    setError(ok ? "" : storageWarning(t));
    return ok;
  }
  function open(draft: Item, tab: string) {
    setError("");
    setEditor({ draft, tab });
  }
  function close() {
    setEditor(null);
    setError("");
  }
  const add = t("إضافة ", "Add ") + labels[section];
  const statuses = seo
    ? {
        indexed: t("السماح بالفهرسة", "Indexing allowed"),
        noindex: t("منع الفهرسة", "Indexing disabled"),
      }
    : {
        published: t("منشور", "Published"),
        draft: t("مسودة", "Draft"),
        translation: t("تنقصه ترجمة", "Missing translation"),
        ...(section === "courses" && {
          online: t("عن بُعد", "Online"),
          onsite: t("حضوري", "In person"),
          diploma: t("دبلوم", "Diploma"),
        }),
      };
  return (
    <>
      <div className="cms-toolbar">
        <SearchBox
          value={query}
          set={(v) => {
            setQuery(v);
            setPage(0);
          }}
          t={t}
        />
        <select
          aria-label={t("تصفية المحتوى", "Filter content")}
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(0);
          }}
        >
          <option value="">{t("كل الحالات", "All statuses")}</option>
          {Object.entries(statuses).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        {canEdit && !seo && (
          <button
            type="button"
            className="cms-btn cms-primary"
            onClick={() => open(newItem(section), "edit")}
          >
            <Plus size={18} />
            {add}
          </button>
        )}
      </div>
      {error && !editor && <Alert>{error}</Alert>}
      <div className="cms-card">
        <div className="cms-row cms-column-head" aria-hidden="true">
          <span>
            {seo
              ? t("العنوان والوصف", "Title and description")
              : t("المحتوى", "Content")}
          </span>
          <span>{t("اللغة", "Language")}</span>
          <span>{seo ? t("الفهرسة", "Indexing") : t("الحالة", "Status")}</span>
          <span>{t("الإجراءات", "Actions")}</span>
        </div>
        {display.map((item) => {
          const summary = seoText(item, locale);
          const name = headline(item, locale);
          const active = seo ? !item.noIndex : item.published;
          const status = seo
            ? active
              ? t("مسموحة", "Allowed")
              : t("ممنوعة", "Disabled")
            : active
              ? t("منشور", "Published")
              : t("مسودة", "Draft");
          const edit = () =>
            open(item, canEdit ? (seo ? "seo" : "edit") : "preview");
          const toggle = seo
            ? active
              ? t("منع الفهرسة", "Disable indexing")
              : t("السماح بالفهرسة", "Allow indexing")
            : active
              ? t("إلغاء النشر", "Unpublish")
              : t("نشر", "Publish");
          return (
            <div className="cms-row" key={item.id}>
              <button type="button" className="cms-item" onClick={edit}>
                <img
                  src={imageSrc(assets.find((x) => x.key === item.image))}
                  alt=""
                />
                <span>
                  <strong dir="auto">
                    {seo ? summary.title || name : name}
                  </strong>
                  <small dir="auto">
                    {seo
                      ? summary.description ||
                        t("أضف وصفًا", "Add a description")
                      : item[locale].category ||
                        (item.route !== undefined
                          ? sources[locale].url(item.route)
                          : labels[item.group])}
                  </small>
                </span>
              </button>
              <div className="cms-locales" dir="ltr">
                {(["ar", "en"] as const).map((lang) => (
                  <span key={lang} data-ready={Boolean(item[lang].title)}>
                    {lang.toUpperCase()}
                  </span>
                ))}
              </div>
              <div className="cms-status" data-active={active}>
                {active ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <CircleDashed size={14} />
                )}
                {status}
              </div>
              <div className="cms-actions">
                <IconButton
                  name={t("معاينة", "Preview") + " " + name}
                  onClick={() => open(item, "preview")}
                >
                  <Eye size={17} />
                </IconButton>
                {canEdit && (
                  <>
                    <IconButton
                      name={t("تعديل", "Edit") + " " + name}
                      onClick={edit}
                    >
                      {seo ? <SearchCheck size={18} /> : <Pencil size={16} />}
                    </IconButton>
                    <button
                      type="button"
                      className="cms-toggle"
                      aria-label={toggle + " " + name}
                      title={toggle}
                      aria-pressed={active}
                      onClick={() =>
                        persist(
                          seo
                            ? { ...item, noIndex: active }
                            : { ...item, published: !active },
                        )
                      }
                    >
                      <span />
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
        {!display.length && <Empty t={t} />}
        <div className="cms-pager">
          <span role="status">
            {t("عرض", "Showing")} {found.length ? current * 8 + 1 : 0}–
            {current * 8 + display.length} {t("من", "of")} {found.length}
          </span>
          {found.length > 8 && (
            <div className="cms-actions">
              <button
                type="button"
                className="cms-icon"
                aria-label={t("السابق", "Previous")}
                disabled={!current}
                onClick={() => setPage(current - 1)}
              >
                {en ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              </button>
              <b>{current + 1}</b>
              <button
                type="button"
                className="cms-icon"
                aria-label={t("التالي", "Next")}
                disabled={(current + 1) * 8 >= found.length}
                onClick={() => setPage(current + 1)}
              >
                {en ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
            </div>
          )}
        </div>
      </div>
      {editor && (
        <Editor
          workspace={props}
          draft={editor.draft}
          tab={editor.tab}
          close={close}
          save={(item) => {
            if (!persist(item)) return false;
            if (!items.some((x) => x.id === item.id)) {
              setPage(0);
              setQuery("");
              setFilter("");
            }
            close();
            return true;
          }}
        />
      )}
    </>
  );
}

function Editor({
  workspace,
  draft,
  tab,
  close,
  save,
}: {
  workspace: Workspace;
  draft: Item;
  tab: string;
  close: () => void;
  save: (item: Item) => boolean;
}) {
  const { t, items, assets, canEdit } = workspace;
  const [item, setItem] = useState(draft);
  const [locale, setLocale] = useState<Locale>(workspace.locale);
  const [view, setView] = useState(tab);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const scroll = useRef<HTMLDivElement>(null);
  const name = fields(t)[item.group];
  const current = item[locale];
  const course = item.group === "courses";
  const fresh = !items.some((x) => x.id === draft.id);
  const seo = seoText(item, locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const metadataOnly = workspace.section === "seo";
  const tabs = {
    ...(!metadataOnly && { edit: t("المحتوى", "Content") }),
    seo: t("محركات البحث", "SEO"),
    preview: t("المعاينة", "Preview"),
  };
  const bodyLabel =
    (
      {
        courses: t("المحاور التدريبية", "Course outline"),
        services: t("نطاق الخدمة", "Service scope"),
        projects: t("الأنشطة والنتائج", "Activities and results"),
        trainers: t("مجالات الخبرة", "Areas of expertise"),
        partners: t("مجالات التعاون", "Areas of collaboration"),
      } as Record<string, string>
    )[item.group] || t("نص المحتوى", "Body text");
  function update(change: Partial<Item>) {
    setItem((prev) => ({ ...prev, ...change }));
    setConfirm(false);
    setError("");
  }
  function modify(key: keyof Copy, value: string) {
    update({ [locale]: { ...current, [key]: value } });
  }
  function switchView(key: string) {
    setView(key);
    setConfirm(false);
    scroll.current?.scrollTo(0, 0);
  }
  function dismiss() {
    if (item !== draft && !confirm) setConfirm(true);
    else close();
  }
  function persist() {
    if (!item.ar.title.trim() && !item.en.title.trim()) {
      switchView("edit");
      setError(
        t(
          "أضف عنوانًا بإحدى اللغتين على الأقل.",
          "Add a title in at least one language.",
        ),
      );
      return;
    }
    if (!isUrl(item.registration ?? "")) {
      switchView("edit");
      setError(
        t(
          "استخدم رابط تسجيل يبدأ بـ https:// أو اتركه فارغًا.",
          "Enter an HTTPS registration link or leave it blank.",
        ),
      );
      return;
    }
    if (
      !save({
        ...item,
        ar: { ...item.ar, title: item.ar.title.trim() },
        en: { ...item.en, title: item.en.title.trim() },
      })
    )
      setError(storageWarning(t));
  }
  const heading = !canEdit
    ? t("معاينة", "Preview")
    : fresh
      ? t("إضافة", "Add")
      : t("تعديل", "Edit");
  return (
    <Dialog t={t} title={heading + " " + name} onClose={dismiss}>
      <div className="cms-dialog-body" ref={scroll}>
        <div className="cms-editor-bar">
          {canEdit && <Tabs list={tabs} value={view} set={switchView} />}
          <LanguagesBar value={locale} onChange={setLocale} />
        </div>
        {view === "edit" && canEdit && (
          <div className="cms-fields">
            <TextField
              label={t("العنوان أو الاسم", "Title or name")}
              value={current.title}
              dir={dir}
              set={(v) => modify("title", v)}
            />
            <TextField
              label={t("نبذة موجزة", "Summary")}
              rows={3}
              maxLength={1200}
              value={current.summary}
              dir={dir}
              set={(v) => modify("summary", v)}
            />
            <TextField
              label={bodyLabel}
              rows={6}
              maxLength={18000}
              value={current.body}
              dir={dir}
              set={(v) => modify("body", v)}
            />
            <div className="cms-pair">
              <TextField
                label={t("التصنيف", "Category")}
                value={current.category}
                dir={dir}
                set={(v) => modify("category", v)}
              />
              <AssetPicker
                assets={assets}
                value={item.image}
                label={t("صورة الغلاف", "Cover image")}
                set={(image) => update({ image })}
                locale={locale}
              />
            </div>
            {["courses", "services", "projects"].includes(item.group) && (
              <TextField
                label={t("الفئة المستهدفة", "Audience")}
                value={current.audience}
                dir={dir}
                set={(v) => modify("audience", v)}
              />
            )}
            {["news", "projects"].includes(item.group) && (
              <TextField
                label={t("التاريخ", "Date")}
                value={current.date}
                dir={dir}
                set={(v) => modify("date", v)}
              />
            )}
            {course && (
              <>
                <TextField
                  label={t("متطلبات الالتحاق", "Requirements")}
                  value={current.requirements}
                  dir={dir}
                  set={(v) => modify("requirements", v)}
                />
                <div className="cms-pair">
                  <label className="cms-field">
                    <span>{t("نوع البرنامج", "Type")}</span>
                    <select
                      value={item.kind}
                      onChange={(e) =>
                        update({
                          kind:
                            e.target.value === "diploma" ? "diploma" : "course",
                        })
                      }
                    >
                      <option value="course">{t("دورة", "Course")}</option>
                      <option value="diploma">{t("دبلوم", "Diploma")}</option>
                    </select>
                  </label>
                  <label className="cms-field">
                    <span>{t("طريقة التدريب", "Delivery")}</span>
                    <select
                      value={item.online ? "online" : "onsite"}
                      onChange={(e) =>
                        update({ online: e.target.value === "online" })
                      }
                    >
                      <option value="online">{t("عن بُعد", "Online")}</option>
                      <option value="onsite">{t("حضوري", "In person")}</option>
                    </select>
                  </label>
                </div>
                <TextField
                  label={t(
                    "رابط التسجيل على Thinkific",
                    "Thinkific registration URL",
                  )}
                  dir="ltr"
                  type="url"
                  placeholder="https://"
                  value={item.registration ?? ""}
                  set={(v) => update({ registration: v.trim() })}
                  maxLength={1000}
                />
              </>
            )}
          </div>
        )}
        {view === "seo" && canEdit && (
          <div className="cms-fields">
            <TextField
              label={t("عنوان نتيجة البحث", "Search title")}
              value={current.seoTitle}
              dir={dir}
              placeholder={current.title}
              set={(v) => modify("seoTitle", v)}
            />
            <small>
              {seo.title.length} / 60 {t("حرفًا مقترحًا", "suggested characters")}
            </small>
            <TextField
              label={t("وصف الصفحة", "Meta description")}
              rows={4}
              maxLength={600}
              value={current.description}
              dir={dir}
              placeholder={current.summary}
              set={(v) => modify("description", v)}
            />
            <small>
              {seo.description.length} / 160{" "}
              {t("حرفًا مقترحًا", "suggested characters")}
            </small>
            <label className="cms-check">
              <input
                type="checkbox"
                checked={!item.noIndex}
                onChange={(e) => update({ noIndex: !e.target.checked })}
              />
              {t(
                "السماح لمحركات البحث بفهرسة الصفحة",
                "Allow search engines to index this page",
              )}
            </label>
            <div className="cms-result" dir={dir} lang={locale}>
              <small>
                {workspace.settings.name[locale]}{" "}
                {item.route !== undefined && (
                  <bdi dir="ltr">{sources[locale].url(item.route)}</bdi>
                )}
              </small>
              <h3>{seo.title || t("العنوان", "Title")}</h3>
              <p>{seo.description || t("الوصف", "Description")}</p>
            </div>
            <small>
              {t(
                "تُستخدم بيانات المحتوى تلقائيًا عند ترك حقول البحث فارغة.",
                "Empty search fields fall back to the content title and summary.",
              )}
            </small>
          </div>
        )}
        {view === "preview" && (
          <div className="cms-preview" lang={locale} dir={dir}>
            <img
              src={imageSrc(assets.find((x) => x.key === item.image))}
              alt=""
            />
            {current.title ? (
              <>
                <small>
                  {[
                    current.category,
                    current.date,
                    course
                      ? sources[locale].t(
                          item.online ? "عن بُعد" : "حضوري",
                          item.online ? "Online" : "In person",
                        )
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
                <h3>{current.title}</h3>
                <p>{current.summary}</p>
                <div>{current.body}</div>
                {current.audience && <p>{current.audience}</p>}
                {current.requirements && <p>{current.requirements}</p>}
              </>
            ) : (
              <p>
                {t(
                  "لم يُضف عنوان بهذه اللغة بعد.",
                  "There is no title in this language yet.",
                )}
              </p>
            )}
          </div>
        )}
      </div>
      <div className="cms-dialog-foot">
        {error && <Alert>{error}</Alert>}
        {confirm ? (
          <>
            <strong>{t("تجاهل التغييرات؟", "Discard edits?")}</strong>
            <button
              type="button"
              className="cms-btn"
              onClick={() => setConfirm(false)}
            >
              {t("متابعة التحرير", "Keep editing")}
            </button>
            <button
              type="button"
              className="cms-btn cms-danger"
              onClick={close}
            >
              {t("تجاهل", "Discard")}
            </button>
          </>
        ) : canEdit ? (
          <>
            {!metadataOnly && (
              <label className="cms-check">
                <input
                  type="checkbox"
                  checked={item.published}
                  onChange={(e) => update({ published: e.target.checked })}
                />
                {t("نشر في المعاينة", "Publish in preview")}
              </label>
            )}
            <button
              type="button"
              className="cms-btn cms-primary"
              onClick={persist}
            >
              <Save size={17} />
              {metadataOnly || item.published
                ? t("حفظ التغييرات", "Save changes")
                : t("حفظ المسودة", "Save draft")}
            </button>
          </>
        ) : (
          <button className="cms-btn" onClick={close}>
            {t("إغلاق", "Close")}
          </button>
        )}
      </div>
    </Dialog>
  );
}

function Preferences({
  t,
  locale,
  settings,
  assets,
  items,
  commit,
  canEdit,
}: Workspace) {
  const [tab, setTab] = useState("identity");
  const [value, setValue] = useState(settings);
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const list = items.filter((x) => x.group === "courses");
  function field(key: "name" | "motto" | "address", label: string) {
    return (
      <div className="cms-pair">
        {(["ar", "en"] as const).map((lang) => (
          <TextField
            key={lang}
            label={label + " · " + lang.toUpperCase()}
            value={value[key][lang]}
            dir={lang === "ar" ? "rtl" : "ltr"}
            set={(v) =>
              setValue({ ...value, [key]: { ...value[key], [lang]: v } })
            }
          />
        ))}
      </div>
    );
  }
  function persist() {
    if (!value.name.ar.trim() || !value.name.en.trim()) {
      setTab("identity");
      setError(
        t(
          "اكتب اسم الأكاديمية باللغتين.",
          "Enter the Academy name in both languages.",
        ),
      );
      return;
    }
    if (
      (value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) ||
      (value.phone && !/^\+?[\d ()-]{7,24}$/.test(value.phone))
    ) {
      setTab("contact");
      setError(
        t(
          "تحقّق من صيغة رقم التواصل والبريد الإلكتروني.",
          "Check the phone number and email address.",
        ),
      );
      return;
    }
    const invalid = list.find(
      (x) => !isUrl(urls[x.id] ?? x.registration ?? ""),
    );
    if (!isUrl(value.platform) || invalid) {
      setTab("learning");
      setError(
        t(
          "أدخل رابطًا آمنًا يبدأ بـ https:// أو اترك الحقل فارغًا.",
          "Use an HTTPS link or leave the field empty.",
        ) +
          " " +
          (invalid ? headline(invalid, locale) : "Thinkific"),
      );
      return;
    }
    const changed = items.map((item) =>
      urls[item.id] === undefined
        ? item
        : { ...item, registration: urls[item.id] },
    );
    const ok = commit(
      { settings: value, items: changed.filter((x) => !defaults.includes(x)) },
      t("حُفظت الإعدادات محليًا", "Settings saved locally"),
    );
    if (ok) setUrls({});
    setError(ok ? "" : storageWarning(t));
  }
  return (
    <div className="cms-card cms-preferences">
      <Tabs
        value={tab}
        set={(key) => {
          setTab(key);
          setError("");
        }}
        list={{
          identity: t("الهوية", "Identity"),
          contact: t("التواصل", "Contact"),
          learning: "Thinkific",
        }}
      />
      <fieldset disabled={!canEdit} className="cms-fields">
        {tab === "identity" && (
          <>
            <h3>{t("هوية الأكاديمية", "Academy identity")}</h3>
            {field("name", t("اسم الأكاديمية", "Academy name"))}
            {field("motto", t("الشعار اللفظي", "Tagline"))}
            <div className="cms-pair">
              <AssetPicker
                assets={assets}
                label={t("شعار الموقع الرئيسي", "Website logo")}
                value={value.logo}
                set={(logo) => setValue({ ...value, logo })}
                locale={locale}
              />
              <AssetPicker
                assets={assets}
                label={t("شعار منصة التعليم", "E-learning logo")}
                value={value.learningLogo}
                set={(learningLogo) => setValue({ ...value, learningLogo })}
                locale={locale}
              />
            </div>
            <small>
              {t(
                "لتجربة شعار جديد، أضف صورته أولًا إلى مكتبة الوسائط.",
                "To try a new logo, add its image to the media library first.",
              )}
            </small>
          </>
        )}
        {tab === "contact" && (
          <>
            <h3>{t("معلومات التواصل العامة", "Public contact information")}</h3>
            <div className="cms-pair">
              <TextField
                label={t("الهاتف وواتساب", "Phone and WhatsApp")}
                dir="ltr"
                type="tel"
                value={value.phone}
                set={(phone) => setValue({ ...value, phone })}
              />
              <TextField
                label={t("البريد الإلكتروني", "Email")}
                dir="ltr"
                type="email"
                value={value.email}
                set={(email) => setValue({ ...value, email: email.trim() })}
              />
            </div>
            {field("address", t("العنوان", "Address"))}
          </>
        )}
        {tab === "learning" && (
          <>
            <h3>{t("منصة التعليم الإلكتروني", "E-learning platform")}</h3>
            <small>
              {t(
                "لتجربة إعداد الروابط فقط. لا تتصل لوحة المعاينة بمنصة Thinkific أو بحسابات الطلاب.",
                "Link settings are a local preview. The dashboard has no connection to Thinkific or learner accounts.",
              )}
            </small>
            <TextField
              label={t("رابط المنصة", "Platform URL")}
              type="url"
              dir="ltr"
              value={value.platform}
              set={(platform) =>
                setValue({ ...value, platform: platform.trim() })
              }
              placeholder="https://"
              maxLength={1000}
            />
            <h3>{t("روابط التسجيل في الدورات", "Course registration URLs")}</h3>
            <div className="cms-pair">
              {list.map((item) => (
                <TextField
                  key={item.id}
                  label={headline(item, locale)}
                  type="url"
                  dir="ltr"
                  value={urls[item.id] ?? item.registration ?? ""}
                  set={(url) => setUrls({ ...urls, [item.id]: url.trim() })}
                  placeholder="https://"
                  maxLength={1000}
                />
              ))}
            </div>
          </>
        )}
      </fieldset>
      {error && <Alert>{error}</Alert>}
      {canEdit && (
        <button type="button" className="cms-btn cms-primary" onClick={persist}>
          <Save size={17} />
          {t("حفظ الإعدادات", "Save settings")}
        </button>
      )}
    </div>
  );
}

const safeTypes = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
async function upload(file: File): Promise<Asset> {
  if (
    !safeTypes.includes(file.type) ||
    file.size > 1024 * 1024 ||
    file.size === 0
  )
    throw new Error();
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  if (file.type === "application/pdf") {
    if (!data.startsWith("data:application/pdf;base64,JVBERi0"))
      throw new Error();
  } else {
    const img = new Image();
    img.src = data;
    await img.decode();
    if (!img.naturalHeight || img.naturalHeight * img.naturalWidth > 16000000)
      throw new Error();
  }
  return {
    key: "file:" + demoId(),
    name: file.name,
    bytes: file.size,
    data,
    alt: { ar: "", en: "" },
  };
}
function Media({
  t,
  locale,
  canEdit,
  assets,
  items,
  settings,
  commit,
}: Workspace) {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState<Asset | null>(null);
  const [remove, setRemove] = useState(false);
  const [error, setError] = useState("");
  const visible = assets.filter((x) => {
    if (
      (filter === "upload" && !x.data) ||
      (filter === "image" && isPDF(x)) ||
      (filter === "file" && !isPDF(x))
    )
      return false;
    return matches([x.name, x.alt.ar, x.alt.en], query);
  });
  const used =
    draft &&
    (items.some((x) => x.image === draft.key) ||
      settings.logo === draft.key ||
      settings.learningLogo === draft.key);
  const editable = assets.filter(
    (x) => !originalImages.includes(x) && x.key !== draft?.key,
  );
  function close() {
    setDraft(null);
    setError("");
    setRemove(false);
  }
  function save() {
    if (!draft || !canEdit) return;
    if (!draft.name.trim()) {
      setError(t("أدخل اسم الملف.", "Enter a file name."));
      return;
    }
    if (remove && (used || !draft.data)) return;
    const ok = commit(
      {
        assets: remove
          ? editable
          : [{ ...draft, name: draft.name.trim() }, ...editable],
      },
      remove
        ? t("حُذف الملف المحلي", "Local file removed")
        : t("حُفظ الملف محليًا", "File saved locally"),
    );
    if (ok) {
      close();
      setQuery("");
      setFilter("all");
    } else setError(storageWarning(t));
  }
  async function add(file: File) {
    setBusy(true);
    setError("");
    try {
      setDraft(await upload(file));
    } catch {
      setError(
        t(
          "اختر صورة PNG أو JPG أو WebP أو ملف PDF صالحًا بحجم لا يتجاوز 1 ميغابايت.",
          "Choose a valid PNG, JPEG, WebP or PDF file up to 1 MB.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  const existing = draft && assets.some((x) => x.key === draft.key);
  return (
    <>
      <div className="cms-toolbar">
        <SearchBox value={query} set={setQuery} t={t} />
        <select
          aria-label={t("نوع الملف", "File type")}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">{t("كل الوسائط", "All media")}</option>
          <option value="image">{t("الصور", "Images")}</option>
          <option value="file">{t("ملفات PDF", "PDF files")}</option>
          <option value="upload">{t("الملفات المضافة", "My uploads")}</option>
        </select>
        {canEdit && (
          <>
            <input
              hidden
              ref={input}
              type="file"
              accept={safeTypes.join(",")}
              onChange={(e) => {
                const file = e.currentTarget.files?.[0];
                e.currentTarget.value = "";
                if (file) void add(file);
              }}
            />
            <button
              type="button"
              className="cms-btn cms-primary"
              disabled={busy}
              onClick={() => input.current?.click()}
            >
              <Upload size={17} />
              {busy
                ? t("جارٍ التحضير…", "Preparing…")
                : t("إضافة ملف", "Add file")}
            </button>
          </>
        )}
      </div>
      {canEdit && (
        <small className="cms-media-tip">
          {t(
            "صور أو ملفات PDF حتى 1 ميغابايت للملف. تجنّب رفع أي بيانات شخصية.",
            "Images or PDF files up to 1 MB each. Avoid files containing personal data.",
          )}
        </small>
      )}
      {error && !draft && <Alert>{error}</Alert>}
      {!visible.length && <Empty t={t} />}
      <div className="cms-gallery">
        {visible.map((a) => (
          <button
            type="button"
            className="cms-asset"
            key={a.key}
            onClick={() => {
              setError("");
              setDraft(a);
            }}
          >
            {isPDF(a) ? (
              <span className="cms-file">
                <FileText size={40} />
                PDF
              </span>
            ) : (
              <img
                className={a.key.endsWith("-logo") ? "cms-logo" : ""}
                src={imageSrc(a)}
                alt={a.alt[locale]}
                loading="lazy"
              />
            )}
            <span className="cms-media-name">
              {isPDF(a) ? <FileText size={15} /> : <ImageIcon size={15} />}
              <bdi>{a.name}</bdi>
            </span>
          </button>
        ))}
      </div>
      {draft && (
        <Dialog
          t={t}
          title={
            existing
              ? t("تفاصيل الملف", "File details")
              : t("إضافة ملف", "Add file")
          }
          onClose={close}
        >
          <div className="cms-dialog-body cms-fields">
            {isPDF(draft) ? (
              <span className="cms-file">
                <FileText size={50} />
                PDF
              </span>
            ) : (
              <img
                className="cms-asset-detail"
                src={imageSrc(draft)}
                alt={draft.alt[locale]}
              />
            )}
            <small>
              {draft.bytes
                ? Math.ceil(draft.bytes / 1024) + " KB"
                : t("من ملفات الموقع", "Site library")}{" "}
              {used && t(" · مستخدم في المحتوى", " · Used in content")}
            </small>
            <fieldset disabled={!canEdit} className="cms-fields">
              <TextField
                label={t("اسم الملف", "File name")}
                value={draft.name}
                set={(name) => setDraft({ ...draft, name })}
              />
              <div className="cms-pair">
                {(["ar", "en"] as const).map((lang) => (
                  <TextField
                    key={lang}
                    label={
                      (isPDF(draft)
                        ? t("الوصف", "Description")
                        : t("النص البديل", "Alt text")) +
                      " · " +
                      lang.toUpperCase()
                    }
                    value={draft.alt[lang]}
                    dir={lang === "ar" ? "rtl" : "ltr"}
                    set={(v) =>
                      setDraft({ ...draft, alt: { ...draft.alt, [lang]: v } })
                    }
                  />
                ))}
              </div>
            </fieldset>
          </div>
          <div className="cms-dialog-foot">
            {error && <Alert>{error}</Alert>}
            {remove ? (
              <>
                <strong>
                  {t("حذف الملف من هذا المتصفّح؟", "Remove this local file?")}
                </strong>
                <button
                  type="button"
                  className="cms-btn"
                  onClick={() => setRemove(false)}
                >
                  {t("إلغاء", "Cancel")}
                </button>
                <button
                  type="button"
                  className="cms-btn cms-danger"
                  onClick={save}
                >
                  {t("حذف", "Remove")}
                </button>
              </>
            ) : (
              <>
                <a
                  className="cms-btn"
                  download={downloadName(draft)}
                  href={isPDF(draft) ? draft.data : imageSrc(draft)}
                >
                  <Download size={17} />
                  {t("تنزيل", "Download")}
                </a>
                {existing && draft.data && !used && canEdit && (
                  <IconButton
                    name={t("حذف", "Remove")}
                    onClick={() => setRemove(true)}
                  >
                    <Trash2 size={17} />
                  </IconButton>
                )}
                {canEdit && (
                  <button
                    type="button"
                    className="cms-btn cms-primary"
                    onClick={save}
                  >
                    <Check size={17} />
                    {t("حفظ الملف", "Save file")}
                  </button>
                )}
              </>
            )}
          </div>
        </Dialog>
      )}
    </>
  );
}
