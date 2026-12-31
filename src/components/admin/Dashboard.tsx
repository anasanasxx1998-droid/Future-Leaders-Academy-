"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpLeft,
  ArrowLeft,
  Globe2,
  LayoutDashboard,
  Files,
  GraduationCap,
  Building2,
  BriefcaseBusiness,
  Users,
  Handshake,
  Newspaper,
  Images,
  Inbox as InboxIcon,
  UserCog,
  Bell,
  Settings2,
  SearchCheck,
  Menu,
  X,
  ChevronDown,
  Eye,
  CheckCircle2,
  ChartNoAxesColumn,
  Monitor,
  Smartphone,
  ShieldCheck,
  LockKeyhole,
  type LucideIcon,
} from "lucide-react";
import { basePath, photo } from "../shared";
import { Content } from "./Content";
import { Inbox, useInbox, statusLabel, type InboxRole } from "./Inbox";
import "@/app/dashboard.css";
import "@/app/admin-inbox.css";

const links: Record<string, [string, string, LucideIcon]> = {
  overview: ["نظرة عامة", "Overview", LayoutDashboard],
  requests: ["الطلبات الواردة", "Incoming requests", InboxIcon],
  notifications: ["الإشعارات", "Notifications", Bell],
  pages: ["صفحات الموقع", "Site pages", Files],
  courses: ["البرامج والدبلومات", "Programmes", GraduationCap],
  services: ["الخدمات", "Services", Building2],
  projects: ["المشاريع والإنجازات", "Projects and impact", BriefcaseBusiness],
  trainers: ["المدربون والخبراء", "Trainers and experts", Users],
  partners: ["الشركاء", "Partners", Handshake],
  news: ["الأخبار والمقالات", "News and articles", Newspaper],
  media: ["مكتبة الوسائط", "Media library", Images],
  users: ["المستخدمون والصلاحيات", "Users and roles", UserCog],
  seo: ["محركات البحث", "Search visibility", SearchCheck],
  settings: ["إعدادات الموقع", "Site settings", Settings2],
};
const groups = [
  ["المتابعة", "Workspace", ["overview", "requests", "notifications"]],
  [
    "إدارة المحتوى",
    "Content",
    [
      "pages",
      "courses",
      "services",
      "projects",
      "trainers",
      "partners",
      "news",
      "media",
    ],
  ],
  ["إدارة النظام", "Administration", ["users", "seo", "settings"]],
] as const;
function accessible(role: InboxRole, key: string) {
  if (!Object.hasOwn(links, key)) return false;
  if (["overview", "notifications"].includes(key)) return true;
  if (role === "officer") return key === "requests";
  if (role === "editor")
    return !["requests", "users", "settings"].includes(key);
  if (role === "vendor") return ["settings", "seo", "media"].includes(key);
  return true;
}
type Store = ReturnType<typeof useInbox>;
function Overview({ en, store }: { en: boolean; store: Store }) {
  const t = (ar: string, english: string) => (en ? english : ar);
  const [week, range] = useState(true);
  const { user, visibleRequests: items } = store;
  const canSee = accessible(user.role, "requests");
  const done = items.filter((x) => x.status === "done").length;
  const data = week
    ? [172, 231, 182, 290, 241, 355, 317]
    : [825, 1130, 1341, 1118, 1580, 1420];
  const labels = week
    ? t(
        "سبت أحد إثنين ثلاثاء أربعاء خميس جمعة",
        "Sat Sun Mon Tue Wed Thu Fri",
      ).split(" ")
    : t(
        "يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر",
        "Jul Aug Sep Oct Nov Dec",
      ).split(" ");
  const total = data.reduce((a, b) => a + b, 0);
  const progress = items.length ? Math.round((done / items.length) * 100) : 0;
  const kpis: [LucideIcon, string, number, string][] = [
    [
      Eye,
      t("زيارات الموقع", "Site visits"),
      total,
      t("مثال توضيحي", "Illustrative data"),
    ],
    [
      InboxIcon,
      t("الطلبات", "Requests"),
      items.length,
      t("ضمن صلاحيتك", "In your scope"),
    ],
    [
      Bell,
      t("غير مقروءة", "Unread"),
      store.unread,
      t("تنبيهات الطلبات", "Request alerts"),
    ],
    [
      CheckCircle2,
      t("مكتملة", "Completed"),
      done,
      t("من طلباتك", "Of your requests"),
    ],
  ];
  const quick =
    user.role === "officer"
      ? ["requests", "notifications"]
      : user.role === "vendor"
        ? ["settings", "media", "seo"]
        : ["courses", "pages", "news", "media"];
  return (
    <div className="dash-grid">
      <div className="dash-kpis">
        {kpis
          .filter((x, i) => canSee || i === 0)
          .map(([Icon, title, value, sub], i) => (
            <div className="dash-panel" key={title}>
              <i>
                <Icon size={21} />
              </i>
              <div>
                <h3>{title}</h3>
                <b dir="ltr">{value.toLocaleString("en-US")}</b>
                <small>{sub}</small>
              </div>
            </div>
          ))}
        {!canSee && (
          <div className="dash-panel dash-protected">
            <LockKeyhole size={23} />
            <p>
              {t(
                "لا تعرض هذه الصلاحية بيانات مقدّمي الطلبات. يمكنك التنقّل بين الحسابات التجريبية من أعلى الصفحة.",
                "Applicant details are hidden for this role. Switch demo users in the top bar to explore other permissions.",
              )}
            </p>
          </div>
        )}
      </div>
      <div className="dash-split">
        <section className="dash-panel dash-report">
          <div className="dash-panel-title">
            <h2>
              <ChartNoAxesColumn size={20} />
              {t("زيارات تجريبية", "Sample traffic")}
            </h2>
            <select
              value={week ? "week" : "half"}
              onChange={(e) => range(e.target.value === "week")}
              aria-label={t("فترة العرض", "Reporting period")}
            >
              <option value="week">{t("أسبوع", "Week")}</option>
              <option value="half">{t("ستة أشهر", "Six months")}</option>
            </select>
          </div>
          <div className="dash-chart" role="list">
            {data.map((v, i) => (
              <div role="listitem" key={labels[i]}>
                <span style={{ height: (v / Math.max(...data)) * 80 + "%" }}>
                  <strong>{v.toLocaleString("en-US")}</strong>
                </span>
                <small>{labels[i]}</small>
              </div>
            ))}
          </div>
          <div className="dash-legend">
            <Smartphone size={16} />
            {t("الهاتف", "Mobile")} {week ? 68 : 61}% <Monitor size={16} />
            {t("الحاسوب والأجهزة اللوحية", "Desktop and tablet")}{" "}
            {week ? 32 : 39}%
          </div>
        </section>
        {canSee ? (
          <section className="dash-panel dash-done">
            <h2>{t("نسبة إكمال الطلبات", "Request completion")}</h2>
            <div
              className="dash-ring"
              style={{
                background:
                  "conic-gradient(var(--gold) " + progress + "%,#ffffff24 0)",
              }}
            >
              <div>
                <b dir="ltr">{progress}%</b>
                <small>{t("مكتمل", "Complete")}</small>
              </div>
            </div>
            <p>
              {t(
                `اكتملت معالجة ${done} من أصل ${items.length} طلبًا تجريبيًا.`,
                `${done} of ${items.length} sample requests completed.`,
              )}
            </p>
          </section>
        ) : (
          <section className="dash-panel dash-done">
            <h2>{t("حساب تجريبي", "Demo account")}</h2>
            <ShieldCheck size={58} />
            <p>{user.title}</p>
          </section>
        )}
      </div>
      <div className="dash-split">
        {canSee && (
          <section className="dash-panel dash-recent">
            <div className="dash-panel-title">
              <h2>{t("أحدث الطلبات", "Latest requests")}</h2>
              <a href="#requests">
                {t("عرض الكل", "View all")}
                <ArrowLeft size={16} />
              </a>
            </div>
            {items.length ? (
              items.slice(0, 5).map((r) => (
                <a href={"#requests/" + r.id} key={r.id}>
                  <span>
                    {r.subject}
                    <small>
                      <bdi>{r.id}</bdi> · {r.name} · {r.date}
                    </small>
                  </span>
                  <span className={"dash-state dash-" + r.status}>
                    {statusLabel(r.status, en)}
                  </span>
                </a>
              ))
            ) : (
              <p>
                {t(
                  "لا توجد طلبات ضمن هذا التخصيص.",
                  "No requests for these assignments.",
                )}
              </p>
            )}
          </section>
        )}
        <section className="dash-panel dash-actions">
          <h2>{t("وصول سريع", "Shortcuts")}</h2>
          {quick.map((k) => {
            const [ar, eng, Icon] = links[k];
            return (
              <a key={k} href={"#" + k}>
                <Icon size={20} />
                {t(ar, eng)}
                <ArrowUpLeft size={18} />
              </a>
            );
          })}
        </section>
      </div>
    </div>
  );
}

export default function Dashboard({ en }: { en: boolean }) {
  const t = (ar: string, eng: string) => (en ? eng : ar);
  const store = useInbox(en);
  const { user, users, unread, switchUser } = store;
  const [hash, choose] = useState("overview");
  const [opened, toggle] = useState(false);
  const drawer = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onHash = () => {
      choose(location.hash.slice(1) || "overview");
      toggle(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const key = hash.split("/")[0];
  const section = accessible(user.role, key) ? key : "overview";
  const heading = links[section][en ? 1 : 0];
  useEffect(() => {
    document.title =
      heading + " | " + t("إدارة فيوتشر ليدرز", "Future Leaders Admin");
  }, [heading, en]);
  useEffect(() => {
    if (!opened) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        toggle(false);
        burger.current?.focus();
      }
    };
    document.addEventListener("keydown", esc);
    drawer.current?.querySelector("a")?.focus();
    return () => document.removeEventListener("keydown", esc);
  }, [opened]);
  const publicURL = basePath + (en ? "/en/" : "/");
  return (
    <div className={"dashboard" + (opened ? " dash-open" : "")}>
      {opened && (
        <button
          className="dash-overlay"
          aria-label={t("إغلاق القائمة", "Close navigation")}
          onClick={() => toggle(false)}
        />
      )}
      <aside className="dash-sidebar" ref={drawer} id="sidebar">
        <div className="dash-brand">
          <a href={publicURL}>
            <img
              src={photo("academy-logo")}
              alt={t("أكاديمية فيوتشر ليدرز", "Future Leaders Academy")}
            />
          </a>
          <span>
            {t("لوحة الإدارة", "Administration")}
            <small>{t("نسخة تجريبية", "Demo workspace")}</small>
          </span>
          <button
            onClick={() => toggle(false)}
            aria-label={t("إغلاق", "Close")}
          >
            <X size={21} />
          </button>
        </div>
        <nav aria-label={t("أقسام الإدارة", "Administration")}>
          {groups.map(([ar, eng, ids]) => {
            const valid = ids.filter((id) => accessible(user.role, id));
            return valid.length ? (
              <div key={ar}>
                <p>{t(ar, eng)}</p>
                {valid.map((k) => {
                  const [a, b, Icon] = links[k];
                  return (
                    <a
                      key={k}
                      href={"#" + k}
                      aria-current={section === k ? "page" : undefined}
                      onClick={() => toggle(false)}
                    >
                      <Icon size={18} />
                      {t(a, b)}
                      {k === "notifications" && !!unread && <b>{unread}</b>}
                    </a>
                  );
                })}
              </div>
            ) : null;
          })}
        </nav>
        <a className="dash-public" href={publicURL}>
          {t("زيارة الموقع", "View site")}
          <ArrowUpLeft size={18} />
        </a>
      </aside>
      <div className="dash-workspace">
        <header className="dash-bar">
          <button
            className="dash-menu"
            aria-controls="sidebar"
            aria-expanded={opened}
            ref={burger}
            onClick={() => toggle(true)}
            aria-label={t("القائمة", "Menu")}
          >
            <Menu />
          </button>
          <a className="dash-home" href={publicURL}>
            <ArrowUpLeft size={18} />
            {t("عرض الموقع", "View site")}
          </a>
          <div className="dash-tools">
            <a
              className="dash-language"
              href={basePath + (en ? "/admin/" : "/en/admin/") + "#" + hash}
              aria-label={en ? "العربية" : "English"}
            >
              <Globe2 size={18} />
              {en ? "AR" : "EN"}
            </a>
            <a
              href="#notifications"
              className="dash-bell"
              aria-label={t("الإشعارات", "Notifications") + " (" + unread + ")"}
            >
              <Bell size={21} />
              {unread > 0 && <b>{unread}</b>}
            </a>
            <label className="dash-profile">
              <span>{user.name.slice(0, 1)}</span>
              <div>
                {user.name}
                <small>{user.title}</small>
              </div>
              <ChevronDown size={16} />
              <select
                aria-label={t("تبديل الحساب التجريبي", "Switch demo account")}
                value={user.id}
                onChange={(e) => {
                  switchUser(e.target.value);
                  location.hash = "overview";
                  choose("overview");
                }}
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} • {u.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </header>
        <main className="dash-main">
          <div className="dash-title">
            <h1>{heading}</h1>
            <span>
              <ShieldCheck size={16} />
              {t("بيانات تجريبية", "Demo data")}
            </span>
          </div>
          <p className="dash-notice">
            {t(
              "معاينة محلية باستخدام بيانات افتراضية. يمكنك تبديل الحساب من الأعلى لتجربة الصلاحيات. التغييرات لا تؤثر على الموقع العام.",
              "Use sample data only. Switch demo users above to explore permissions. Changes stay in this browser and do not affect the public site.",
            )}
          </p>
          {store.temporary && (
            <p role="status">
              {t(
                "التخزين المحلي غير متاح. التغييرات مؤقتة.",
                "Browser storage unavailable. Changes are temporary.",
              )}
            </p>
          )}
          {store.ready &&
            (section === "overview" ? (
              <Overview en={en} store={store} />
            ) : ["notifications", "users", "requests"].includes(section) ? (
              <Inbox key={section} section={section} en={en} store={store} />
            ) : (
              <Content
                key={section}
                section={section}
                en={en}
                canEdit={accessible(user.role, section)}
              />
            ))}
        </main>
      </div>
    </div>
  );
}
