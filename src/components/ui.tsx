import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  ChevronLeft,
  ChevronRight,
  Search,
  MapPin,
  Phone,
  MessageCircle,
  X,
  Expand,
  Plus,
  UserRound,
  Check,
  Share2,
} from "lucide-react";
import { regions, tel, type Entry } from "@/data/catalog";
import map from "@/data/map.json";
import { language, photo, number } from "./shared";

export const Context = createContext<ReturnType<typeof language>>(null!);
export const useSite = () => useContext(Context);
type Content = { children?: ReactNode };
export function Button({
  path,
  secondary,
  children,
}: Content & { path: string; secondary?: boolean }) {
  const { url } = useSite();
  return (
    <a
      className={"button " + (secondary ? "secondary" : "")}
      href={path.startsWith("#") ? path : url(path)}
    >
      {children}
      {!secondary && <ArrowLeft size={20} />}
    </a>
  );
}
export function TextLink({ path, children }: Content & { path: string }) {
  const { url, titles } = useSite();
  return (
    <a className="textlink" href={url(path)}>
      {children ?? titles[path]}
      <ArrowLeft size={18} />
    </a>
  );
}
export function Section({
  title,
  label,
  children,
  tint,
  more,
  anchor,
}: Content & {
  title?: string;
  label?: string;
  tint?: boolean;
  more?: string;
  anchor?: string;
}) {
  const { t } = useSite();
  return (
    <section className={"section " + (tint ? "tint" : "")} id={anchor}>
      <div className="wrap reveal">
        {title && (
          <div className="sec-head">
            <div>
              {label && <div className="eyebrow">{label}</div>}
              <h2>{title}</h2>
            </div>
            {more && (
              <TextLink path={more}>{t("عرض الكل", "View all")}</TextLink>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
export function Intro({
  img,
  label,
  title,
  body,
  children,
}: Content & { img: string; label: string; title: string; body: string }) {
  return (
    <div className="split intro">
      <div>
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
        <p>{body}</p>
        {children}
      </div>
      <div className="framed">
        <img loading="lazy" src={photo(img)} alt="" />
      </div>
    </div>
  );
}
export function ContactInfo() {
  const { t, address } = useSite();
  return (
    <div className="contact-links">
      <span>
        <MapPin />
        {address}
      </span>
      <a href={"tel:" + tel}>
        <Phone />
        <bdi dir="ltr">+967 776 630 201</bdi>
      </a>
      <a
        href={"https://wa.me/" + tel.slice(1)}
        rel="noreferrer"
        target="_blank"
      >
        <MessageCircle />
        {t("واتساب", "WhatsApp")}
      </a>
    </div>
  );
}
export function CardList({ entries }: { entries: Entry[] }) {
  const { url, t } = useSite();
  return (
    <div className="cards">
      {entries.map((x) => (
        <article key={x.id} className="card">
          <a href={url(x.id)}>
            <div className="cover">
              {x.group === "experts" ? (
                <UserRound size={68} />
              ) : (
                <img loading="lazy" src={photo(x.img)} alt="" />
              )}
              {(x.mode || x.group === "experts") && (
                <small>{x.mode || t("ملف تجريبي", "Sample profile")}</small>
              )}
            </div>
            <div className="meta">
              {[x.category, x.kind, x.date].filter(Boolean).join(" · ")}
            </div>
            <h3>{x.name}</h3>
            <p>{x.intro}</p>
          </a>
          <div className="card-foot">
            <TextLink path={x.id}>{t("عرض التفاصيل", "View details")}</TextLink>
            {x.status && <a href={url(x.id + "#form")}>{x.status}</a>}
          </div>
        </article>
      ))}
    </div>
  );
}
export function Directory({
  entries,
  project = false,
}: {
  entries: Entry[];
  project?: boolean;
}) {
  const { t } = useSite();
  const [q, query] = useState(""),
    [filters, filter] = useState<Record<string, string>>({});
  const normalize = (x: string) =>
    x
      .toLowerCase()
      .replace(/[أإآ]/g, "ا")
      .replace(/[\u064b-\u065fـ]/g, "")
      .trim();
  const choices: Record<string, string> = {
    category: t("كل المجالات", "All categories"),
    kind: t("نوع البرنامج", "Programme type"),
    status: t("حالة التسجيل", "Registration status"),
    mode: t("آلية التدريب", "Delivery"),
  };
  if (project) choices.area = t("كل المحافظات", "All governorates");
  function values(e: Entry, k: string) {
    return k === "area"
      ? regions(t)
      : project
        ? e.items
        : [String(e[k as keyof Entry] || "")];
  }
  const list = entries.filter(
    (e) =>
      normalize(
        [
          e.name,
          e.category,
          e.intro,
          ...e.items,
          ...(project ? regions(t) : []),
        ].join(" "),
      ).includes(normalize(q)) &&
      Object.entries(filters).every(([k, v]) => !v || values(e, k).includes(v)),
  );
  return (
    <>
      <div className="filters">
        <label>
          <Search size={19} />
          <input
            aria-label={t("بحث", "Search")}
            placeholder={t("ابحث بالاسم أو المجال", "Search by name or field")}
            value={q}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        {Object.entries(choices).map(([k, label]) => {
          const options = Array.from(
            new Set(entries.flatMap((x) => values(x, k))),
          ).filter(Boolean);
          return (
            options.length > 1 && (
              <select
                aria-label={label}
                key={k}
                value={filters[k] || ""}
                onChange={(e) => filter({ ...filters, [k]: e.target.value })}
              >
                <option value="">{label}</option>
                {options.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            )
          );
        })}
      </div>
      {(q || Object.values(filters).some(Boolean)) && (
        <div className="flex items-center gap-6 mb-8">
          <strong aria-live="polite">
            {t("عدد النتائج", "Results")} ({list.length})
          </strong>
          <button
            className="textlink"
            onClick={() => {
              filter({});
              query("");
            }}
          >
            {t("مسح الفلاتر", "Reset filters")}
            <X size={16} />
          </button>
        </div>
      )}
      {!list.length ? (
        <p>
          {t(
            "لم نجد نتائج مطابقة. جرّب كلمة أخرى أو غيّر خيارات البحث.",
            "No matches. Try a different term or filter.",
          )}
        </p>
      ) : project ? (
        <Intro
          img={list[0].img}
          title={list[0].name}
          label="2023"
          body={list[0].intro}
        >
          <TextLink path={list[0].id}>
            {t("دراسة المشروع", "View case study")}
          </TextLink>
        </Intro>
      ) : (
        <CardList entries={list} />
      )}
    </>
  );
}
export function ServiceList() {
  const { data, url } = useSite();
  const [index, choose] = useState(0);
  return (
    <div className="split service-list">
      <div>
        {data.services.map((s, i) => (
          <a
            key={s.id}
            href={url(s.id)}
            onMouseEnter={() => choose(i)}
            onFocus={() => choose(i)}
          >
            <small>{number(i + 1)}</small>
            {s.name}
            <ArrowUpLeft size={20} />
          </a>
        ))}
      </div>
      <img
        className="fade"
        key={index}
        src={photo(data.services[index].img)}
        alt=""
      />
    </div>
  );
}
function Count({ value }: { value: number }) {
  const [n, set] = useState(value);
  const el = useRef<HTMLElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let raf: number;
    const observer = new IntersectionObserver(([item]) => {
      if (!item.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function animate(now: number) {
        const f = Math.min(1, Math.max(0, (now - start) / 900));
        set(Math.round(value * (1 - (1 - f) ** 3)));
        if (f < 1) raf = requestAnimationFrame(animate);
      }
      raf = requestAnimationFrame(animate);
    });
    observer.observe(el.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return <strong ref={el}>{n.toLocaleString("en-US")}</strong>;
}
export function Impact() {
  const { t, data, id } = useSite();
  const [region, set] = useState(0);
  const names = regions(t);
  return (
    <section className="dark section impact">
      <div className="wrap split">
        <div>
          <div className="eyebrow">
            {t("أثر المشروع", "Project impact")} · 2023
          </div>
          <h2>{data.project.name}</h2>
          <div className="stats">
            {[3800, 21, 20, 6].map((v, i) => (
              <div key={i}>
                <Count value={v} />
                {
                  t(
                    "مستفيد ومستفيدة|برنامجًا مهنيًا|مديرية|محافظات",
                    "Participants|Vocational courses|Districts|Governorates",
                  ).split("|")[i]
                }
              </div>
            ))}
          </div>
          {id !== data.project.id && (
            <Button path={data.project.id}>
              {t("تفاصيل المشروع", "Project details")}
            </Button>
          )}
        </div>
        <div>
          <svg
            viewBox="-10 -10 660 390"
            role="group"
            aria-label={t("خريطة اليمن", "Map of Yemen")}
          >
            <path fill="#194577" stroke="#5581ad" strokeWidth="1.5" d={map.d} />
            {map.pins.map(([x, y], i) => (
              <g
                key={i}
                onClick={() => set(i)}
                className="cursor-pointer"
                aria-hidden="true"
              >
                {region === i && (
                  <circle fill="#ffc33160" r="17" cx={x} cy={y} />
                )}
                <circle
                  r={region === i ? 8 : 6}
                  fill={i === region ? "#ffbc21" : "white"}
                  cx={x}
                  cy={y}
                />
                <circle r="10" fill="transparent" cx={x} cy={y} />
              </g>
            ))}
            <text
              x="315"
              y="310"
              fill="#ffc331"
              textAnchor="middle"
              fontSize="26"
            >
              {names[region]}
            </text>
          </svg>
          <div className="regions">
            {names.map((x, i) => (
              <button
                aria-pressed={region === i}
                onClick={() => set(i)}
                key={x}
              >
                {x}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="steps">
      {items.map((x, i) => (
        <li key={x}>
          <b>{number(i + 1)}</b>
          {x}
        </li>
      ))}
    </ol>
  );
}
export function Gallery({ images }: { images: string[] }) {
  const { t } = useSite();
  const [i, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <div className="gallery">
        {images.map((x, n) => (
          <button
            key={x}
            onClick={() => {
              set(n);
              dialog.current?.showModal();
            }}
            aria-label={t("تكبير الصورة", "Enlarge image") + " " + (n + 1)}
          >
            <img loading="lazy" alt="" src={photo(x)} />
            <Expand />
          </button>
        ))}
      </div>
      <small>
        {t("مشاهد توضيحية غير توثيقية", "Illustrative scenes only")}
      </small>
      <dialog ref={dialog} aria-label={t("معرض الصور", "Gallery")}>
        <img src={photo(images[i])} alt="" />
        <div className="flex justify-between items-center p-4" dir="ltr">
          <button
            aria-label={t("السابق", "Previous")}
            onClick={() => set((i + images.length - 1) % images.length)}
          >
            <ChevronLeft />
          </button>
          {i + 1} / {images.length}
          <button
            aria-label={t("التالي", "Next")}
            onClick={() => set((i + 1) % images.length)}
          >
            <ChevronRight />
          </button>
          <button
            aria-label={t("إغلاق", "Close")}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
      </dialog>
    </div>
  );
}
export function FAQ({ items }: { items: string[][] }) {
  const { t } = useSite();
  return (
    <Section title={t("الأسئلة الشائعة", "Frequently asked questions")}>
      <div className="faq">
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={19} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
export function Share() {
  const { t } = useSite();
  const [state, set] = useState("");
  return (
    <>
      <button
        className="textlink"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href);
            set(t("تم نسخ رابط المشاركة", "Link copied"));
          } catch {
            set(location.href);
          }
        }}
      >
        <Share2 size={18} />
        {t("نسخ رابط المشاركة", "Copy share link")}
      </button>
      <small className="block break-all" role="status">
        {state}
      </small>
    </>
  );
}
