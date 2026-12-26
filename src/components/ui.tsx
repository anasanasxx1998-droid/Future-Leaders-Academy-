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
  ChevronDown,
  MonitorPlay,
  GraduationCap,
  SearchX,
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
  const { url, t, data } = useSite();
  return (
    <div className="cards">
      {entries.map((x) => {
        const expert = x.group === "experts";
        const news = x.group === "news";
        const label = expert ? t("ملف توضيحي", "Sample profile") : x.mode;
        const LabelIcon = x.mode === data.online ? MonitorPlay : GraduationCap;
        const meta = [
          x.category !== x.name && !expert && x.category,
          x.kind,
          x.date,
        ].filter(Boolean);
        return (
          <article key={x.id} className={"card card-" + x.group}>
            <a href={url(x.id)} className="card-main" aria-label={x.name}>
              <div className="cover">
                <img
                  loading="lazy"
                  decoding="async"
                  src={photo(x.img)}
                  alt=""
                />
                {label && (
                  <small>
                    <LabelIcon size={16} />
                    {label}
                  </small>
                )}
              </div>
              <div className="card-body">
                {meta.length > 0 && (
                  <div className="meta">
                    {meta.map((item) => (
                      <span key={String(item)}>{item}</span>
                    ))}
                  </div>
                )}
                <h3>{x.name}</h3>
                <p>{x.intro}</p>
              </div>
            </a>
            <div className="card-foot">
              <TextLink path={x.id}>
                {news
                  ? t("اقرأ المقال", "Read article")
                  : expert
                    ? t("عرض التخصص", "Explore field")
                    : t("عرض التفاصيل", "View details")}
              </TextLink>
              {x.status && (
                <a
                  href={url(x.id + "#form")}
                  aria-label={x.status + " – " + x.name}
                >
                  {x.status}
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function searchKey(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064b-\u065fـ]/g, "")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim()
    .replace(/\s+/g, " ");
}

export function Directory({
  entries,
  project = false,
  featuredId,
}: {
  entries: Entry[];
  project?: boolean;
  featuredId?: string;
}) {
  const { t } = useSite();
  const [q, query] = useState("");
  const [filters, filter] = useState<Record<string, string>>({});
  const choices: Record<string, string> = project
    ? {
        field: t("كل المجالات", "All fields"),
        area: t("كل المحافظات", "Governorate"),
      }
    : {
        category: t("كل المجالات", "All categories"),
        kind: t("نوع البرنامج", "Course type"),
        status: t("حالة التسجيل", "Enrolment"),
        mode: t("آلية التدريب", "Delivery"),
      };
  function values(e: Entry, key: string) {
    if (key === "area") return regions(t);
    if (key === "field") return e.items;
    return [String(e[key as keyof Entry] || "")];
  }
  const words = searchKey(q).split(" ");
  const list = entries.filter((e) => {
    const haystack = searchKey(
      [
        e.name,
        e.category,
        e.intro,
        e.kind,
        e.mode,
        e.img,
        ...e.items,
        ...(project ? regions(t) : []),
      ].join(" "),
    );
    return (
      words.every((word) => haystack.includes(word)) &&
      Object.entries(filters).every(([k, v]) => !v || values(e, k).includes(v))
    );
  });
  const active = q || Object.values(filters).some(Boolean);
  return (
    <>
      <div className="filters" role="search">
        <label>
          <Search size={20} />
          <input
            type="search"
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
              <div className="filter-option" key={k}>
                <select
                  aria-label={label}
                  value={filters[k] || ""}
                  onChange={(e) => filter({ ...filters, [k]: e.target.value })}
                >
                  <option value="">{label}</option>
                  {options.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </div>
            )
          );
        })}
      </div>
      {active && (
        <div className="filter-feedback">
          <strong role="status">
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
        <div className="directory-empty">
          <SearchX size={34} />
          <h3>{t("لم نجد نتائج مطابقة", "No matching results")}</h3>
          <p>
            {t(
              "جرّب كلمة أخرى أو غيّر خيارات البحث.",
              "Try a different term or filter.",
            )}
          </p>
        </div>
      ) : project ? (
        <Intro
          img={list[0].img}
          title={list[0].name}
          label={list[0].date ?? list[0].category}
          body={list[0].intro}
        >
          <TextLink path={list[0].id}>
            {t("دراسة المشروع", "View case study")}
          </TextLink>
        </Intro>
      ) : (
        <CardList
          entries={
            featuredId && !active
              ? list.filter((item) => item.id !== featuredId)
              : list
          }
        />
      )}
    </>
  );
}

export function ServiceList() {
  const { data, url } = useSite();
  const [index, choose] = useState(0);
  const current = data.services[index];
  return (
    <div className="split service-list">
      <div className="service-index">
        {data.services.map((s, i) => (
          <a
            key={s.id}
            href={url(s.id)}
            data-preview={index === i}
            onMouseEnter={() => choose(i)}
            onFocus={() => choose(i)}
          >
            <small aria-hidden="true">{number(i + 1)}</small>
            <img
              className="service-thumb"
              src={photo(s.img)}
              alt=""
              loading="lazy"
              decoding="async"
            />
            {s.name}
            <ArrowUpLeft size={21} />
          </a>
        ))}
      </div>
      <figure className="service-preview">
        {data.services.map((s, i) => (
          <img
            key={s.id}
            loading="lazy"
            decoding="async"
            src={photo(s.img)}
            data-preview={index === i}
            alt=""
          />
        ))}
        <figcaption className="fade" key={index}>
          <strong>
            <a href={url(current.id)}>{current.name}</a>
          </strong>
          <p>{current.intro}</p>
        </figcaption>
      </figure>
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
  const [pinX, pinY] = map.pins[region];
  const labelX = pinX + 135;
  const labelY = pinY - 30;
  return (
    <section className="dark section impact">
      <div className="wrap split">
        <div>
          <div className="eyebrow">
            {t("أثر المشروع", "Project impact")} · 2023
          </div>
          <h2>{data.project.name}</h2>
          <p className="impact-brief">
            {t(
              "جمع المشروع بين الدعم الغذائي وتعلّم حِرف تساعد المشاركين على كسب العيش.",
              "The project combined food assistance with vocational training to help participants earn a living.",
            )}
          </p>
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
        <figure className="reach">
          <figcaption>
            <MapPin size={18} />
            {t("المحافظات المستفيدة", "Participating governorates")}
          </figcaption>
          <svg
            className="reach-map"
            viewBox="-10 -10 660 390"
            role="group"
            aria-label={t("خريطة اليمن", "Map of Yemen")}
          >
            <defs>
              <pattern
                id="points"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
              >
                <rect width="6" height="6" fill="#ffffff1a" />
                <circle cx="3" cy="3" r="1.3" fill="#ffffff55" />
              </pattern>
            </defs>
            <path
              fill="url(#points)"
              stroke="#ffffff99"
              strokeWidth="1.3"
              d={map.d}
            />
            <g className="map-label" key={region} pointerEvents="none">
              <path
                d={`M${pinX} ${pinY} l45 -30 h90`}
                stroke="var(--gold)"
                fill="none"
                strokeWidth="2.5"
              />
              <rect
                x={labelX - 74}
                y={labelY - 25}
                width="148"
                height="50"
                rx="25"
                fill="var(--gold)"
              />
              <text
                x={labelX}
                y={labelY + 8}
                textAnchor="middle"
                fontSize="23"
                fontWeight="600"
                fill="var(--ink)"
              >
                {names[region]}
              </text>
            </g>
            {map.pins.map(([x, y], i) => (
              <g
                key={i}
                onClick={() => set(i)}
                className="cursor-pointer"
                aria-hidden="true"
              >
                {region === i && (
                  <circle
                    className="map-pulse"
                    fill="#f9c50866"
                    r="18"
                    cx={x}
                    cy={y}
                  />
                )}
                <circle
                  r={region === i ? 8 : 6}
                  fill={i === region ? "var(--gold)" : "white"}
                  cx={x}
                  cy={y}
                />
                <circle r="10" fill="transparent" cx={x} cy={y} />
              </g>
            ))}
          </svg>
          <div
            className="regions"
            role="group"
            aria-label={t("حدّد محافظة على الخريطة", "Highlight a governorate")}
          >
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
        </figure>
      </div>
    </section>
  );
}
export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="steps" role="list">
      {items.map((x, i) => (
        <li key={x}>
          <b aria-hidden="true">{number(i + 1)}</b>
          <span>{x}</span>
        </li>
      ))}
    </ol>
  );
}

export function Gallery({ images }: { images: string[] }) {
  const { t } = useSite();
  const [i, set] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  const captions: Record<string, string> = {
    welding: t("التدريب على اللحام", "Welding practice"),
    business: t("ريادة الأعمال", "Entrepreneurship"),
    sewing: t("مهارات الخياطة", "Sewing skills"),
    hall: t("قاعة تدريب", "Training room"),
    board: t("قاعة اجتماعات", "Meeting room"),
    projector: t("معدات العرض", "Presentation equipment"),
    audio: t("تجهيزات الصوت", "Audio equipment"),
    field: t("التدريب الميداني", "Field training"),
    chairs: t("تجهيز القاعات", "Room preparation"),
    lab: t("معمل حاسوب", "Computer lab"),
    warehouse: t("التخزين", "Storage"),
    trucks: t("النقل", "Transport"),
    tools: t("أدوات العمل", "Workshop tools"),
    laptop: t("العمل على الحاسوب", "Laptop work"),
    speaking: t("مهارات التحدث", "Speaking skills"),
    online: t("التعلّم عن بُعد", "Online learning"),
    english: t("اللغة الإنجليزية", "English lessons"),
    excel: t("تحليل البيانات", "Data analysis"),
    planning: t("التخطيط", "Planning"),
    accounts: t("المحاسبة", "Accounting"),
    class: t("التدريب في القاعة", "Classroom training"),
    team: t("عمل الفريق", "Teamwork"),
    meeting: t("جلسة عمل", "Working session"),
    strategy: t("التخطيط الاستراتيجي", "Strategic planning"),
  };
  const move = (offset: number) =>
    set((n) => (n + offset + images.length) % images.length);
  return (
    <div className="image-set">
      <div className="gallery">
        {images.map((x, n) => (
          <button
            key={x}
            onClick={() => {
              set(n);
              dialog.current?.showModal();
            }}
            aria-label={[
              t("تكبير الصورة", "Enlarge image"),
              n + 1,
              captions[x],
            ].join(" ")}
          >
            <img loading="lazy" alt="" src={photo(x)} />
            <Expand size={17} />
          </button>
        ))}
      </div>
      <small>{t("صور توضيحية", "Illustrative images")}</small>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={t("معرض الصور", "Gallery")}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        <img
          key={images[i]}
          src={photo(images[i])}
          loading="lazy"
          alt={captions[images[i]] || t("صورة توضيحية", "Illustration")}
          onTouchStart={(event) => {
            startX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            const dx = event.changedTouches[0].clientX - startX.current;
            if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
          }}
        />
        <div className="lightbox-bar" dir="ltr">
          <button aria-label={t("السابق", "Previous")} onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <span role="status">
            {number(i + 1)} / {number(images.length)}
          </span>
          <button aria-label={t("التالي", "Next")} onClick={() => move(1)}>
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
    <Section>
      <div className="faq">
        <div>
          <h2>{t("الأسئلة الشائعة", "Frequently asked questions")}</h2>
          <TextLink path="contact">
            {t("اطرح سؤالك", "Ask a question")}
          </TextLink>
        </div>
        <div>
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
