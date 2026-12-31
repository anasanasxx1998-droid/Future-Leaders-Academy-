"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bell,
  BellRing,
  Check,
  CheckCheck,
  ChevronLeft,
  CircleCheck,
  Clock3,
  Download,
  FilePlus2,
  History,
  Inbox as InboxIcon,
  Mail,
  MailOpen,
  MessageCircle,
  PencilLine,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  UserRoundPlus,
  X,
} from "lucide-react";
import { catalog, type T } from "@/data/catalog";

const statuses = {
  new: ["جديد", "New"],
  review: ["قيد المراجعة", "Under review"],
  missing: ["يحتاج إلى استكمال", "Needs information"],
  processing: ["قيد المعالجة", "In progress"],
  done: ["مكتمل", "Completed"],
  rejected: ["مرفوض", "Rejected"],
};
const roles = {
  owner: ["المالك الرئيسي للأكاديمية", "Academy owner"],
  manager: ["مدير النظام", "System administrator"],
  editor: ["محرر المحتوى", "Content editor"],
  officer: ["موظف متابعة الطلبات", "Requests officer"],
  vendor: ["المورد التقني", "Technical provider"],
};
export type InboxRole = keyof typeof roles;
export type InboxStatus = keyof typeof statuses;
export function statusLabel(status: InboxStatus, en: boolean) {
  return statuses[status][en ? 1 : 0];
}
const translate =
  (en: boolean): T =>
  (ar, english) =>
    en ? english : ar;
type Account = {
  id: string;
  ar: string;
  en: string;
  role: InboxRole;
  scope: string[];
};
type Topic = { id: string; name: string; department: string; type: string };
type Event = { by: string; at: string; note: string; status?: InboxStatus };
type Entry = {
  id: string;
  received: string;
  topic: string;
  sample: number;
  status: InboxStatus;
};
export type InboxRequest = Entry & {
  name: string;
  email: string;
  phone: string;
  date: string;
  location: string;
  type: string;
  department: string;
  subject: string;
  details: string;
  events: Event[];
};
type State = {
  current: string;
  accounts: Account[];
  entries: Entry[];
  log: Record<string, Event[]>;
  read: Record<string, string[]>;
};

const key = "fla:admin:inbox:v1";
const staff: Account[] = [
  { id: "owner", ar: "ليان", en: "Layan", role: "owner", scope: [] },
  { id: "manager", ar: "سامر", en: "Samer", role: "manager", scope: [] },
  { id: "editor", ar: "دانا", en: "Dana", role: "editor", scope: [] },
  {
    id: "courses",
    ar: "يُسر",
    en: "Yusr",
    role: "officer",
    scope: ["training/excel", "training/accounts"],
  },
  {
    id: "logistics",
    ar: "مازن",
    en: "Mazen",
    role: "officer",
    scope: [
      "services/venues",
      "services/logistics",
      "services/equipment",
      "services/centres",
    ],
  },
  { id: "vendor", ar: "نور", en: "Noor", role: "vendor", scope: [] },
];
// Fictional records only. These are intentionally independent of public forms.
const samples = [
  [
    "training/excel",
    "سارة",
    "Sarah",
    "عدن",
    "Aden",
    "أستخدم الجداول أسبوعياً وأرغب في تعلّم إعداد لوحة مؤشرات. هل تتوفر مجموعة مسائية؟",
    "I use spreadsheets weekly and would like to build a dashboard. Is there an evening class?",
  ],
  [
    "services/venues",
    "عمر",
    "Omar",
    "عدن",
    "Aden",
    "نحتاج إلى قاعة تتسع لـ 25 مشاركاً ليومين مع جهاز عرض وطاولات عمل جماعية.",
    "We need a room for 25 people for two days, with a projector and group tables.",
  ],
  [
    "quote",
    "ريم",
    "Reem",
    "لحج",
    "Lahj",
    "نرغب في عرض فني ومالي لتجهيز معمل حاسوب من 15 مقعداً مع النقل والتركيب.",
    "Please quote for a 15-seat computer lab, including delivery and installation.",
  ],
  [
    "services/capacity",
    "هدى",
    "Huda",
    "عدن",
    "Aden",
    "نبحث عن تدريب عملي لفريق من 12 موظفاً حول متابعة المشاريع وقياس النتائج.",
    "Our team of 12 needs practical training in project monitoring and evaluation.",
  ],
  [
    "training/accounts",
    "نادر",
    "Nader",
    "تعز",
    "Taiz",
    "أرغب في دراسة دبلوم المحاسبة عن بُعد. ما متطلبات المشاركة عبر زوم؟",
    "I am interested in the online accounting diploma. What do I need to attend on Zoom?",
  ],
  [
    "services/equipment",
    "سليم",
    "Salim",
    "لحج",
    "Lahj",
    "نرغب في استئجار 18 حاسوباً محمولاً مع الملحقات لمدة أسبوع.",
    "We would like to rent 18 laptops with accessories for one week.",
  ],
  [
    "general",
    "مها",
    "Maha",
    "عدن",
    "Aden",
    "كيف أصل إلى مقر الأكاديمية في البريقة؟ أودّ معرفة أوقات الزيارة.",
    "How do I get to the Academy in Al Buraiqah? Please let me know the visiting hours.",
  ],
  [
    "services/centres",
    "جواد",
    "Jawad",
    "الحديدة",
    "Al Hudaydah",
    "نحتاج إلى مركز مؤقت يضم قاعتين لتدريب 40 مشاركاً على مدى شهر.",
    "We need a temporary centre with two classrooms for 40 participants for one month.",
  ],
  [
    "training/english",
    "رنا",
    "Rana",
    "حضرموت",
    "Hadhramaut",
    "أود التركيز على المحادثة في بيئة العمل ضمن الجلسات الفردية.",
    "I would like to practise workplace conversations in one-to-one sessions.",
  ],
  [
    "services/logistics",
    "ياسر",
    "Yasser",
    "عدن",
    "Aden",
    "هل يمكن تنسيق نقل مواد التدريب إلى ثلاث قاعات في اليوم نفسه؟",
    "Can you arrange delivery of course materials to three venues on the same day?",
  ],
  [
    "training/excel",
    "مرام",
    "Maram",
    "عدن",
    "Aden",
    "لديّ خبرة في الدوال الأساسية وأرغب في تعلّم الجداول المحورية.",
    "I know basic spreadsheet functions and want to learn about pivot tables.",
  ],
  [
    "services/venues",
    "يزن",
    "Yazan",
    "عدن",
    "Aden",
    "نحتاج إلى قاعة لاجتماع 14 شخصاً صباح الثلاثاء، مع نظام صوتي.",
    "We need a meeting room for 14 people on Tuesday morning with audio equipment.",
  ],
];
function initialState(): State {
  const stages: InboxStatus[] = [
    "new",
    "new",
    "new",
    "review",
    "missing",
    "processing",
    "done",
    "review",
    "processing",
    "rejected",
    "done",
    "done",
  ];
  const entries = samples.map(([topic], sample) => ({
    topic,
    sample,
    id: "FLA-" + (1042 - sample),
    status: stages[sample],
    received: new Date(
      Date.UTC(2026, 11, 21, 8, 35) - sample * 13800000,
    ).toISOString(),
  }));
  return { current: "owner", accounts: staff, entries, log: {}, read: {} };
}
function topicsFor(t: T): Topic[] {
  const { courses, services } = catalog(t);
  return [
    ...courses.map(({ id, name }) => ({
      id,
      name,
      department: t("التدريب", "Training"),
      type: t("تسجيل في برنامج", "Programme registration"),
    })),
    ...services.map(({ id, name }) => ({
      id,
      name,
      department: [
        "services/capacity",
        "services/consulting",
        "services/vocational",
      ].includes(id)
        ? t("خدمات المؤسسات", "Institutional services")
        : t("الخدمات اللوجستية", "Logistics"),
      type:
        (
          {
            "services/equipment": t("تأجير معدات", "Equipment rental"),
            "services/venues": t("حجز قاعة", "Room booking"),
            "services/centres": t("تجهيز مركز", "Temporary centre"),
            "services/logistics": t("دعم لوجستي", "Logistics support"),
            "services/capacity": t("بناء قدرات", "Capacity building"),
          } as Record<string, string>
        )[id] || name,
    })),
    {
      id: "quote",
      name: t("عرض فني ومالي", "Technical and financial proposal"),
      department: t("خدمات المؤسسات", "Institutional services"),
      type: t("عرض سعر", "Quotation"),
    },
    {
      id: "general",
      name: t("استفسار عام", "General enquiry"),
      department: t("التواصل", "Enquiries"),
      type: t("استفسار عام", "General enquiry"),
    },
  ];
}
const previouslyRead = initialState()
  .entries.filter((r) => r.status !== "new")
  .map((r) => r.id);
const fullAccess = (role: InboxRole) => role === "owner" || role === "manager";
function formatDate(value: string, en: boolean, time = false) {
  return new Intl.DateTimeFormat(en ? "en-GB" : "ar-YE-u-nu-latn", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Aden",
    ...(time ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(new Date(value));
}
function readState() {
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      const value: State = JSON.parse(stored);
      if (
        value.accounts.some((a) => a.id === value.current) &&
        Array.isArray(value.entries) &&
        value.log &&
        value.read
      )
        return value;
    }
  } catch {
    /* The demo can also run without browser storage. */
  }
  return initialState();
}

export function useInbox(en: boolean) {
  const [state, set] = useState<State>(initialState);
  const [ready, setReady] = useState(false);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    set(readState());
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }, [state, ready]);
  const topics = useMemo(() => topicsFor(translate(en)), [en]);
  const users = state.accounts.map((a) => ({
    ...a,
    name: en ? a.en : a.ar,
    title: roles[a.role][en ? 1 : 0],
  }));
  const user = users.find((a) => a.id === state.current) || users[0];
  const allowed = topics.filter(
    (topic) =>
      fullAccess(user.role) ||
      (user.role === "officer" && user.scope.includes(topic.id)),
  );
  const visibleRequests: InboxRequest[] = state.entries.flatMap((entry) => {
    const topic = allowed.find((item) => item.id === entry.topic);
    const sample = samples[entry.sample];
    if (!topic || !sample) return [];
    return [
      {
        ...entry,
        name: sample[en ? 2 : 1],
        location: sample[en ? 4 : 3],
        details: sample[en ? 6 : 5],
        subject: topic.name,
        type: topic.type,
        department: topic.department,
        date: formatDate(entry.received, en),
        phone: "+967 7•• ••• " + entry.id.slice(-3),
        email: "demo" + entry.id.slice(-4) + "@example.invalid",
        events: state.log[entry.id] || [],
      },
    ];
  });
  const read = state.read[user.id] || previouslyRead;
  const isUnread = (id: string) =>
    !read.includes(id) && visibleRequests.some((r) => r.id === id);
  const unread = visibleRequests.filter((r) => isUnread(r.id)).length;
  function markRead(id?: string) {
    const fresh = visibleRequests
      .filter((r) => (!id || r.id === id) && isUnread(r.id))
      .map((r) => r.id);
    if (!fresh.length) return;
    set((prev) => ({
      ...prev,
      read: {
        ...prev.read,
        [user.id]: [
          ...new Set([...(prev.read[user.id] || previouslyRead), ...fresh]),
        ],
      },
    }));
  }
  function switchUser(id: string) {
    if (users.some((u) => u.id === id))
      set((prev) => ({ ...prev, current: id }));
  }
  function saveAccount(account: Account) {
    const prior = users.find((a) => a.id === account.id);
    if (
      !fullAccess(user.role) ||
      prior?.role === "owner" ||
      account.role === "owner"
    )
      return;
    if (
      user.role === "manager" &&
      (prior?.role === "manager" || account.role === "manager")
    )
      return;
    set((prev) => ({
      ...prev,
      accounts: prior
        ? prev.accounts.map((a) => (a.id === account.id ? account : a))
        : [...prev.accounts, account],
    }));
  }
  function update(id: string, status: InboxStatus, note: string) {
    const item = visibleRequests.find((r) => r.id === id);
    if (!item || (item.status === status && !note.trim())) return;
    const event: Event = {
      by: user.id,
      at: new Date().toISOString(),
      note: note.trim(),
      status: item.status !== status ? status : undefined,
    };
    set((prev) => ({
      ...prev,
      entries: prev.entries.map((r) => (r.id === id ? { ...r, status } : r)),
      log: { ...prev.log, [id]: [event, ...(prev.log[id] || [])] },
    }));
  }
  const available = samples
    .map((_, i) => i)
    .filter((i) => allowed.some((a) => a.id === samples[i][0]));
  function simulate() {
    if (!available.length) return;
    const sample =
      available[(state.entries.length - samples.length) % available.length] ??
      0;
    const entry: Entry = {
      id: "FLA-" + (1043 + state.entries.length - samples.length),
      received: new Date().toISOString(),
      status: "new",
      topic: samples[sample][0],
      sample,
    };
    set((prev) => ({ ...prev, entries: [entry, ...prev.entries] }));
    return entry.id;
  }
  return {
    user,
    users,
    switchUser,
    visibleRequests,
    unread,
    markRead,
    isUnread,
    update,
    saveAccount,
    topics,
    allowed,
    simulate,
    canSimulate: available.length > 0,
    ready,
    temporary,
  };
}
type Store = ReturnType<typeof useInbox>;
type Props = { store: Store; en: boolean };

const allStatuses = Object.keys(statuses) as InboxStatus[];
function Status({ value, en }: { value: InboxStatus; en: boolean }) {
  return (
    <span className="inbox-status" data-state={value}>
      {statusLabel(value, en)}
    </span>
  );
}

function exportDemo(rows: InboxRequest[], en: boolean) {
  const t = translate(en);
  const headings = [
    t("رقم الطلب", "Reference"),
    t("تاريخ الاستلام", "Received"),
    t("مقدم الطلب", "Applicant"),
    t("الهاتف", "Phone"),
    t("البريد", "Email"),
    t("المحافظة", "Governorate"),
    t("نوع الطلب", "Request"),
    t("القسم", "Department"),
    t("الموضوع", "Subject"),
    t("التفاصيل", "Details"),
    t("الحالة", "Status"),
  ];
  const values = rows.map((r) => [
    r.id,
    r.received,
    r.name,
    r.phone,
    r.email,
    r.location,
    r.type,
    r.department,
    r.subject,
    r.details,
    statusLabel(r.status, en),
  ]);
  // Quoting alone doesn't prevent spreadsheet formula evaluation.
  const cell = (s: string) =>
    '"' +
    (/^[\s\uFEFF]*[=+@-]/u.test(s) ? "'" : "") +
    s.replaceAll('"', '""') +
    '"';
  const csv = [headings, ...values]
    .map((row) => row.map(cell).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "FLA-demo-" + (en ? "en" : "ar") + ".csv";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function RequestList({ store, en }: { store: Store; en: boolean }) {
  const t = translate(en);
  const [q, query] = useState("");
  const [department, filterDepartment] = useState("");
  const [type, filterType] = useState("");
  const [status, filterStatus] = useState("");
  const items = store.visibleRequests;
  const clean = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0640\u064b-\u065f]/gu, "")
      .replace(/[٠-٩]/gu, (n) => String(n.charCodeAt(0) - 1632))
      .trim();
  const needle = clean(q);
  const results = items.filter(
    (r) =>
      (!department || department === r.department) &&
      (!type || type === r.type) &&
      (!status || status === r.status) &&
      clean(
        [
          r.id,
          r.name,
          r.type,
          r.subject,
          r.location,
          r.email,
          r.department,
          r.details,
        ].join(" "),
      ).includes(needle),
  );
  const filters = [
    {
      label: t("جميع الأقسام", "All departments"),
      value: department,
      update: filterDepartment,
      choices: [...new Set(items.map((r) => r.department))],
    },
    {
      label: t("كل الأنواع", "All types"),
      value: type,
      update: filterType,
      choices: [...new Set(items.map((r) => r.type))],
    },
    {
      label: t("كل الحالات", "All statuses"),
      value: status,
      update: filterStatus,
      choices: allStatuses,
    },
  ];
  return (
    <div className="inbox-sheet">
      <div className="inbox-top">
        <div>
          <h2>{t("سجل الطلبات", "Request register")}</h2>
          <p>
            {t(
              "طلبات تجريبية ضمن صلاحيات الحساب الحالي.",
              "Demo requests available to the selected account.",
            )}
          </p>
        </div>
        <button
          className="inbox-btn inbox-primary"
          disabled={!results.length}
          onClick={() => exportDemo(results, en)}
        >
          <Download />
          {t("تصدير النتائج CSV", "Export CSV")}
        </button>
      </div>
      <div className="inbox-tools">
        <label className="inbox-search">
          <Search size={17} />
          <input
            value={q}
            type="search"
            placeholder={t(
              "الاسم، الرقم أو الموضوع",
              "Name, reference or subject",
            )}
            aria-label={t("بحث في الطلبات", "Search requests")}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        {filters.map(({ label, value, update, choices }, i) => (
          <select
            key={label}
            value={value}
            onChange={(e) => update(e.target.value)}
            aria-label={label}
          >
            <option value="">{label}</option>
            {choices.map((s) => (
              <option value={s} key={s}>
                {i === 2 ? statusLabel(s as InboxStatus, en) : s}
              </option>
            ))}
          </select>
        ))}
      </div>
      <div className="inbox-counter">
        <span role="status">
          {t("عدد النتائج", "Results")} <strong>{results.length}</strong>{" "}
          {t("من", "of")} {items.length}
        </span>
        {(q || department || type || status) && (
          <button
            type="button"
            className="inbox-text"
            onClick={() => {
              query("");
              filterType("");
              filterDepartment("");
              filterStatus("");
            }}
          >
            <X size={16} />
            {t("مسح الفلاتر", "Clear filters")}
          </button>
        )}
      </div>
      {results.length ? (
        <table
          className="inbox-table"
          aria-label={t("جدول الطلبات الواردة", "Incoming requests")}
        >
          <thead>
            <tr>
              <th>{t("الرقم والتاريخ", "Reference and date")}</th>
              <th>{t("مقدم الطلب", "Applicant")}</th>
              <th>{t("نوع الطلب", "Request type")}</th>
              <th>{t("القسم", "Department")}</th>
              <th>{t("الحالة", "Status")}</th>
              <th aria-label={t("التفاصيل", "Details")} />
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.id}>
                <td>
                  <a
                    href={"#requests/" + r.id}
                    aria-label={t("تفاصيل الطلب ", "View request ") + r.id}
                  >
                    <bdi>{r.id}</bdi>
                    {store.isUnread(r.id) && (
                      <i
                        className="inbox-unread"
                        title={t("لم يُقرأ", "Unread")}
                      />
                    )}
                  </a>
                  <small>{r.date}</small>
                </td>
                <td>
                  <strong>{r.name}</strong>
                  <small>{r.location}</small>
                </td>
                <td>
                  <strong>{r.type}</strong>
                  {r.type !== r.subject && <small>{r.subject}</small>}
                </td>
                <td>{r.department}</td>
                <td>
                  <Status value={r.status} en={en} />
                </td>
                <td>
                  <ChevronLeft className="inbox-next" size={18} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <Empty
          title={
            items.length
              ? t("لم نجد طلبات مطابقة", "No matching requests")
              : t("لا توجد طلبات لهذا الحساب", "No requests for this account")
          }
        />
      )}
    </div>
  );
}

function RequestDetails({ item, store, en }: { item: InboxRequest } & Props) {
  const t = translate(en);
  const [status, setStatus] = useState(item.status);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    store.markRead(item.id);
  }, [item.id, store.user.id]);
  const dirty = item.status !== status || !!note.trim();
  const fields = [
    [t("مقدم الطلب", "Applicant"), item.name],
    [t("المحافظة", "Governorate"), item.location],
    [t("الهاتف", "Phone"), item.phone],
    [t("البريد الإلكتروني", "Email"), item.email],
    [t("نوع الطلب", "Type"), item.type],
    [t("القسم", "Department"), item.department],
  ];
  const summary = [
    t("طلب تجريبي", "Demo request") + " · " + item.id,
    item.subject,
    item.location,
    item.details,
    statusLabel(item.status, en),
  ].join("\n");
  return (
    <>
      <a href="#requests" className="inbox-text inbox-back">
        <ArrowLeft size={17} />
        {t("جميع الطلبات", "All requests")}
      </a>
      <div className="inbox-columns">
        <div>
          <article className="inbox-sheet">
            <div className="inbox-top">
              <div>
                <bdi className="inbox-id">{item.id}</bdi>
                <h2>{item.subject}</h2>
                <p>{formatDate(item.received, en, true)}</p>
              </div>
              <Status en={en} value={item.status} />
            </div>
            <dl className="inbox-info">
              {fields.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="inbox-pad">
              <h3>{t("تفاصيل الطلب", "Request details")}</h3>
              <p>{item.details}</p>
            </div>
            <div className="inbox-bottom">
              <a
                className="inbox-btn"
                target="_blank"
                rel="noopener noreferrer"
                href={"https://wa.me/?text=" + encodeURIComponent(summary)}
              >
                <MessageCircle />
                {t("مشاركة عبر واتساب", "Share via WhatsApp")}
              </a>
              <small>
                {t(
                  "تختار المستلم وتؤكد الإرسال بنفسك. الملخص لا يتضمن بيانات التواصل أو الملاحظات الداخلية.",
                  "Choose a recipient and confirm manually. Contact details and internal notes are excluded.",
                )}
              </small>
            </div>
          </article>
        </div>
        <div>
          <form
            className="inbox-sheet inbox-pad inbox-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!dirty) return;
              store.update(item.id, status, note);
              setNote("");
              setSaved(true);
            }}
          >
            <h3>
              <SlidersHorizontal size={18} />
              {t("متابعة الطلب", "Manage request")}
            </h3>
            <label>
              {t("حالة الطلب", "Request status")}
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value as InboxStatus);
                  setSaved(false);
                }}
              >
                {allStatuses.map((s) => (
                  <option value={s} key={s}>
                    {statusLabel(s, en)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("ملاحظة داخلية", "Internal note")}
              <textarea
                maxLength={1200}
                rows={3}
                value={note}
                placeholder={t(
                  "اكتب ملاحظة لفريق المتابعة…",
                  "Leave a note for the team…",
                )}
                onChange={(e) => {
                  setNote(e.target.value);
                  setSaved(false);
                }}
              />
            </label>
            <button className="inbox-btn inbox-primary" disabled={!dirty}>
              <Check />
              {t("حفظ التغييرات", "Save changes")}
            </button>
            {saved && (
              <small className="inbox-confirm" role="status">
                <CircleCheck size={16} />
                {t("تم تحديث الطلب التجريبي", "Demo request updated")}
              </small>
            )}
          </form>
          <section className="inbox-sheet inbox-pad inbox-activity">
            <h3>
              <History size={18} />
              {t("سجل المتابعة", "Activity log")}
            </h3>
            <ol>
              {item.events.map((event) => (
                <li key={event.at}>
                  <strong>
                    {store.users.find((u) => u.id === event.by)?.name}
                  </strong>
                  <small>{formatDate(event.at, en, true)}</small>
                  {event.status && <Status value={event.status} en={en} />}
                  {event.note && <p dir="auto">{event.note}</p>}
                </li>
              ))}
              <li>
                <strong>
                  {t("استلام الطلب التجريبي", "Demo request received")}
                </strong>
                <small>{formatDate(item.received, en, true)}</small>
              </li>
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}
function Empty({ title }: { title: string }) {
  return (
    <div className="inbox-empty" role="status">
      <InboxIcon size={32} />
      <h3>{title}</h3>
    </div>
  );
}

function description(role: InboxRole, t: T) {
  return {
    owner: t(
      "جميع الأقسام والطلبات والمحتوى والحسابات والإعدادات.",
      "All departments, requests, content, accounts and settings.",
    ),
    manager: t(
      "إدارة المحتوى وجميع الطلبات وحسابات الموظفين.",
      "Manage content, all requests and staff accounts.",
    ),
    editor: t(
      "تحديث محتوى الموقع والوسائط دون الوصول لبيانات الطلبات.",
      "Edit site content and media without access to requests.",
    ),
    officer: t(
      "متابعة الطلبات والإشعارات في نطاق التكليف فقط.",
      "Manage requests and notifications for assigned areas only.",
    ),
    vendor: t(
      "مراجعة إعدادات الموقع التقنية دون الوصول لبيانات الطلبات.",
      "Review technical settings without access to requests.",
    ),
  }[role];
}
function AccountEditor({
  store,
  en,
  account,
  close,
}: { account: Account; close: (saved?: string) => void } & Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, set] = useState<Account>(account);
  const t = translate(en);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const fields = (en ? ["en", "ar"] : ["ar", "en"]) as ("en" | "ar")[];
  const departments = [
    ...new Set(store.topics.map((topic) => topic.department)),
  ];
  const title = account.id
    ? t("تعديل الصلاحيات", "Edit permissions")
    : t("إضافة حساب تجريبي", "Add demo account");
  const valid =
    draft[fields[0]].trim() &&
    (draft.role !== "officer" || draft.scope.length > 0);
  function toggle(ids: string[], active: boolean) {
    const scope = active
      ? [...new Set([...draft.scope, ...ids])]
      : draft.scope.filter((id) => !ids.includes(id));
    set({ ...draft, scope });
  }
  return (
    <dialog
      className="inbox-dialog"
      ref={dialog}
      aria-labelledby="inbox-edit-title"
      onCancel={() => close()}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          const ar = draft.ar.trim(),
            english = draft.en.trim();
          store.saveAccount({
            role: draft.role,
            id: draft.id || "account-" + Date.now(),
            ar: ar || english,
            en: english || ar,
            scope: draft.role === "officer" ? draft.scope : [],
          });
          close(en ? english : ar);
        }}
      >
        <div className="inbox-top">
          <div>
            <h2 id="inbox-edit-title">{title}</h2>
            <p>
              {t("استخدم أسماء افتراضية فقط.", "Use fictional names only.")}
            </p>
          </div>
          <button
            type="button"
            className="inbox-icon"
            aria-label={t("إغلاق", "Close")}
            onClick={() => close()}
          >
            <X size={20} />
          </button>
        </div>
        <div className="inbox-pad inbox-form">
          <div className="inbox-fields">
            {fields.map((language, i) => (
              <label key={language}>
                {language === "ar"
                  ? t("الاسم بالعربية", "Arabic name")
                  : t("الاسم بالإنجليزية", "English name")}
                {!i ? " *" : ""}
                <input
                  dir={language === "ar" ? "rtl" : "ltr"}
                  type="text"
                  autoComplete="off"
                  value={draft[language]}
                  maxLength={48}
                  required={!i}
                  onChange={(e) =>
                    set({ ...draft, [language]: e.target.value })
                  }
                />
              </label>
            ))}
          </div>
          <label>
            {t("الدور الوظيفي", "Role")}
            <select
              value={draft.role}
              onChange={(e) =>
                set({ ...draft, role: e.target.value as InboxRole })
              }
            >
              {(Object.keys(roles) as InboxRole[])
                .filter(
                  (role) =>
                    role !== "owner" &&
                    (role !== "manager" || store.user.role === "owner"),
                )
                .map((role) => (
                  <option value={role} key={role}>
                    {roles[role][en ? 1 : 0]}
                  </option>
                ))}
            </select>
          </label>
          <p>{description(draft.role, t)}</p>
          {draft.role === "officer" && (
            <>
              <div>
                <h3>
                  {t(
                    "الأقسام والبرامج والخدمات",
                    "Departments, programmes and services",
                  )}
                </h3>
                <p>
                  {t(
                    "اختر قسماً كاملاً أو بنداً واحداً على الأقل.",
                    "Assign a department or at least one item.",
                  )}
                </p>
              </div>
              {departments.map((department) => {
                const list = store.topics.filter(
                  (topic) => topic.department === department,
                );
                const ids = list.map((topic) => topic.id);
                const count = ids.filter((id) =>
                  draft.scope.includes(id),
                ).length;
                return (
                  <div key={department} className="inbox-scope">
                    <label>
                      <input
                        type="checkbox"
                        ref={(box) => {
                          if (box)
                            box.indeterminate = count > 0 && count < ids.length;
                        }}
                        checked={count === ids.length}
                        onChange={(e) => toggle(ids, e.target.checked)}
                      />
                      {department}
                      <bdi>
                        {count} / {ids.length}
                      </bdi>
                    </label>
                    <div>
                      {list.map(({ id, name }) => (
                        <label key={id}>
                          <input
                            type="checkbox"
                            checked={draft.scope.includes(id)}
                            onChange={(e) => toggle([id], e.target.checked)}
                          />
                          {name}
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
        <div className="inbox-actions">
          <button type="button" className="inbox-btn" onClick={() => close()}>
            {t("إلغاء", "Cancel")}
          </button>
          <button
            type="submit"
            disabled={!valid}
            className="inbox-btn inbox-primary"
          >
            <Check />
            {t("حفظ الصلاحيات", "Save permissions")}
          </button>
        </div>
      </form>
    </dialog>
  );
}

function Users({ store, en }: Props) {
  const [draft, edit] = useState<Account | null>(null);
  const [saved, confirm] = useState("");
  const t = translate(en);
  if (!fullAccess(store.user.role))
    return (
      <Empty
        title={t(
          "إدارة الحسابات متاحة للمالك ومدير النظام",
          "Only the owner and administrator can manage accounts",
        )}
      />
    );
  return (
    <>
      <section className="inbox-sheet">
        <div className="inbox-top">
          <div>
            <h2>{t("حسابات الفريق", "Team accounts")}</h2>
            <p>
              {t(
                "حدّد الدور والقسم لتخصيص الطلبات والإشعارات لكل موظف.",
                "Assign a role and department to tailor each team member’s inbox.",
              )}
            </p>
          </div>
          <button
            className="inbox-btn inbox-primary"
            onClick={() =>
              edit({ ar: "", en: "", id: "", role: "officer", scope: [] })
            }
          >
            <UserRoundPlus />
            {t("إضافة حساب", "Add account")}
          </button>
        </div>
        <div className="inbox-callout">
          <ShieldCheck size={20} />
          <span>
            {t(
              "صلاحيات تجريبية على هذا الجهاز. تتطلب حماية البيانات الفعلية مصادقة وتحقّقاً من الصلاحيات على الخادم.",
              "These permissions are simulated on this device. Real access control requires authentication and authorisation on the server.",
            )}
          </span>
        </div>
        {saved && (
          <div className="inbox-confirm" role="status">
            <CircleCheck size={17} />
            {t("تم حفظ صلاحيات", "Saved permissions for")} <bdi>{saved}</bdi>
          </div>
        )}
        <ul className="inbox-users">
          {store.users.map((u) => {
            const officer = u.role === "officer";
            const editable =
              u.role !== "owner" &&
              (u.role !== "manager" || store.user.role === "owner");
            return (
              <li key={u.id}>
                <span className="inbox-avatar" aria-hidden>
                  {u.name[0]}
                </span>
                <div>
                  <strong>
                    <bdi>{u.name}</bdi>
                  </strong>
                  {u.id === store.user.id && (
                    <b className="inbox-current">{t("الحالي", "Current")}</b>
                  )}
                  <small>{u.title}</small>
                </div>
                <div className="inbox-role">
                  {officer
                    ? store.topics
                        .filter((topic) => u.scope.includes(topic.id))
                        .map((topic) => (
                          <span key={topic.id}>{topic.name}</span>
                        ))
                    : description(u.role, t)}
                </div>
                {editable && (
                  <button
                    type="button"
                    className="inbox-btn"
                    aria-label={
                      t("تعديل صلاحيات ", "Edit permissions for ") + u.name
                    }
                    onClick={() => edit(u)}
                  >
                    <PencilLine />
                    {t("تعديل", "Edit")}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      {draft && (
        <AccountEditor
          account={draft}
          store={store}
          en={en}
          close={(value) => {
            edit(null);
            confirm(value || "");
          }}
        />
      )}
    </>
  );
}

function Notifications({ store, en }: Props) {
  const [onlyUnread, filter] = useState(false);
  const t = translate(en);
  const items = store.visibleRequests.filter(
    (r) => !onlyUnread || store.isUnread(r.id),
  );
  return (
    <section className="inbox-sheet">
      <div className="inbox-top">
        <div>
          <h2>{t("تنبيهات الاستلام", "Request notifications")}</h2>
          <p>
            {t(
              "تظهر هنا الطلبات الواردة ضمن مسؤولياتك فقط.",
              "Only requests assigned to your areas appear here.",
            )}
          </p>
        </div>
        {store.canSimulate && (
          <button
            className="inbox-btn inbox-primary"
            onClick={() => store.simulate()}
          >
            <FilePlus2 />
            {t("محاكاة طلب جديد", "Simulate new request")}
          </button>
        )}
      </div>
      <div className="inbox-notice-tools">
        <div
          role="group"
          aria-label={t("تصفية الإشعارات", "Filter notifications")}
        >
          <button aria-pressed={!onlyUnread} onClick={() => filter(false)}>
            {t("الكل", "All")}
          </button>
          <button aria-pressed={onlyUnread} onClick={() => filter(true)}>
            {t("غير مقروء", "Unread")} <b aria-live="polite">{store.unread}</b>
          </button>
        </div>
        <button
          type="button"
          className="inbox-text"
          onClick={() => store.markRead()}
          disabled={!store.unread}
        >
          <CheckCheck size={18} />
          {t("تحديد الكل كمقروء", "Mark all as read")}
        </button>
      </div>
      {items.length ? (
        <ul className="inbox-notifications">
          {items.map((r) => {
            const unread = store.isUnread(r.id);
            return (
              <li key={r.id} data-unread={unread}>
                <a href={"#requests/" + r.id}>
                  <span className="inbox-avatar">
                    {unread ? <BellRing size={20} /> : <Bell size={19} />}
                  </span>
                  <div>
                    <strong>
                      {t("استلام طلب", "Request received")} · <bdi>{r.id}</bdi>
                    </strong>
                    <p>
                      {r.name} · {r.subject}
                    </p>
                    <small>
                      <Clock3 size={14} />
                      {formatDate(r.received, en, true)}
                    </small>
                  </div>
                </a>
                {unread ? (
                  <button
                    className="inbox-icon"
                    title={t("تحديد كمقروء", "Mark as read")}
                    aria-label={t("تحديد كمقروء ", "Mark as read ") + r.id}
                    onClick={() => store.markRead(r.id)}
                  >
                    <Mail size={19} />
                  </button>
                ) : (
                  <MailOpen size={18} aria-label={t("مقروء", "Read")} />
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <Empty
          title={
            onlyUnread
              ? t("قرأت جميع الإشعارات", "You’re all caught up")
              : t("لا إشعارات لهذا الحساب", "No notifications for this account")
          }
        />
      )}
    </section>
  );
}

export function Inbox({ section, en, store }: Props & { section: string }) {
  const t = translate(en);
  const [id, select] = useState("");
  useEffect(() => {
    const readHash = () =>
      select(location.hash.match(/^#requests\/([^/]+)$/)?.[1] || "");
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [section]);
  const item = store.visibleRequests.find((r) => r.id === id);
  const props = { store, en };
  if (!store.ready) return null;
  return (
    <div className="inbox-root" key={store.user.id} dir={en ? "ltr" : "rtl"}>
      {section === "requests" && (
        <div hidden={!!id}>
          <RequestList {...props} />
        </div>
      )}
      {section === "notifications" ? (
        <Notifications {...props} />
      ) : section === "users" ? (
        <Users {...props} />
      ) : item ? (
        <RequestDetails key={id} item={item} {...props} />
      ) : id ? (
        <div className="inbox-sheet inbox-pad">
          <a href="#requests" className="inbox-text">
            {t("جميع الطلبات", "All requests")}
          </a>
          <Empty
            title={t(
              "الطلب غير متاح لهذا الحساب",
              "Request unavailable to this account",
            )}
          />
        </div>
      ) : null}
    </div>
  );
}
