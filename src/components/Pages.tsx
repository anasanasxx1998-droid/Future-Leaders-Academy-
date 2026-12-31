import { requestPages } from "@/data/requestPages";
import { RequestPage } from "./RequestPage";
import { useState, type ReactNode } from "react";
import {
  ChevronLeft,
  ExternalLink,
  ArrowUpLeft,
  Compass,
  Flag,
  Layers3,
  UsersRound,
  ClipboardList,
  LibraryBig,
  MapPin,
  GraduationCap,
  ArrowLeft,
  BookOpen,
  CalendarDays,
  MonitorPlay,
  Presentation,
  MapPinned,
  Timer,
} from "lucide-react";
import { platformUrl, regions, type Entry } from "@/data/catalog";
import { number, photo } from "./shared";
import { ArticleExercise } from "./ArticleExercise";

import { CentrePlanner } from "./CentrePlanner";
import { Form, Track } from "./Forms";
import {
  useSite,
  Button,
  TextLink,
  Section,
  CardList,
  Directory,
  Impact,
  ServiceList,
  Intro,
  ContactInfo,
  Steps,
  Gallery,
  FAQ,
  Share,
} from "./ui";

function Breadcrumb() {
  const { id, titles, url } = useSite();
  const group = id.split("/")[0];
  const parent = ["equipment", "venues"].includes(group)
    ? "services/" + group
    : group;
  return (
    <div className="folio-crumb">
      <a href={url()}>{titles[""]}</a>
      <ChevronLeft size={15} />
      {id === parent ? (
        <span>{titles[id]}</span>
      ) : (
        <a href={url(parent)}>{titles[parent]}</a>
      )}
    </div>
  );
}

function FeaturedProgrammes() {
  const { data, t, url } = useSite();
  const courses = data.courses.slice(0, 3);
  const [index, select] = useState(0);
  const active = courses[index];
  return (
    <div
      className="folio-featured"
      role="group"
      aria-label={t(
        "برامج من إعلانات الأكاديمية",
        "Programmes from the Academy",
      )}
    >
      <a className="folio-poster" href={url(active.id)} aria-live="polite">
        <img
          src={photo(active.img)}
          alt=""
          key={active.img}
          fetchPriority="high"
        />
        <span>
          <small>{t("برنامج مميّز", "Featured programme")}</small>
          <strong>{active.name}</strong>
        </span>
        <ArrowLeft aria-hidden size={22} />
      </a>
      <div className="folio-selector">
        {courses.map((course, i) => (
          <button
            type="button"
            key={course.id}
            onClick={() => select(i)}
            aria-label={course.name}
            aria-pressed={index === i}
          >
            <img src={photo(course.img)} alt="" />
            <span>
              {
                t(
                  "الإكسل|الإنجليزية|المحاسبة",
                  "Excel|English|Accounting",
                ).split("|")[i]
              }
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function CourseLine({ entry }: { entry: Entry }) {
  const { data } = useSite();
  const Mode = entry.mode === data.online ? MonitorPlay : Presentation;
  return (
    <div className="folio-course-line">
      <span>
        <GraduationCap size={19} />
        {entry.kind}
      </span>
      <span>
        <Mode size={18} />
        {entry.mode}
      </span>
      <span>
        <BookOpen size={17} />
        {entry.category}
      </span>
    </div>
  );
}

function Mast({
  img,
  desc,
  children,
  label,
}: {
  img: string;
  desc: string;
  children?: ReactNode;
  label?: string;
}) {
  const { id, titles, address, t, data } = useSite();
  const [group, detail] = id.split("/");
  const wide = img === "team" || img === "solar";
  const mosaic = id === "about";
  const reading = group === "news";
  const course = data.courses.find((entry) => entry.id === id);
  const project = group === "projects" && detail;
  const dark = wide || ["services", "about", "partners"].includes(group);
  const mode = wide
    ? "wide"
    : mosaic
      ? "mosaic"
      : reading
        ? "story"
        : course
          ? "study"
          : project
            ? "case-cover"
            : id === "training"
              ? "programmes"
              : dark
                ? "service"
                : "simple";
  return (
    <section
      className={"mast folio-hero folio-" + mode + (dark ? " folio-night" : "")}
    >
      {!wide && !reading && <div aria-hidden className="folio-rings" />}
      <div className="wrap folio-grid">
        <div className="folio-copy">
          <Breadcrumb />
          {label && <div className="eyebrow">{label}</div>}
          <h1>{titles[id]}</h1>
          {course && <CourseLine entry={course} />}
          <p>{desc}</p>
          {children}
          {id === "about" && (
            <span className="folio-location">
              <MapPin size={18} />
              {address}
            </span>
          )}
        </div>
        {id === "training" ? (
          <FeaturedProgrammes />
        ) : (
          <div className="folio-art">
            <img fetchPriority="high" src={photo(img)} alt="" />
            {mosaic &&
              ["class", "strategy"].map((key) => (
                <img key={key} src={photo(key)} alt="" />
              ))}
            {project && (
              <a className="folio-outcome" href="#impact">
                <strong dir="ltr">3,800</strong>
                <span>{t("مستفيد ومستفيدة", "Participants")}</span>
                <ArrowUpLeft size={22} aria-hidden />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function Pathways({ links }: { links: string[][] }) {
  const { url, titles } = useSite();
  return (
    <div className="folio-paths">
      {links.map(([path, subtitle, title], i) => (
        <a href={path.startsWith("#") ? path : url(path)} key={path}>
          <span>{number(i + 1)}</span>
          <div>
            <h3>{title || titles[path]}</h3>
            <p>{subtitle}</p>
          </div>
          <ArrowUpLeft size={23} />
        </a>
      ))}
    </div>
  );
}

function Scope({ service }: { service: string }) {
  const { t } = useSite();
  const questions: Record<string, string[]> = {
    capacity: [
      t(
        "ما المهمة التي تواجه فيها الفرق صعوبة؟",
        "Which task is difficult for the team?",
      ),
      t(
        "أرسل مثالًا على مهمة متكررة، مثل إعداد تقرير شهري. حدّد ما يتأخر أو يكثر فيه الخطأ، ومن يراجع النتيجة. يمكن استخدام المهمة نفسها لقياس التقدّم بعد الورشة.",
        "Describe a recurring task, such as preparing monthly reports. Identify delays, common errors and who checks the result. The same task can serve as a benchmark after the workshop.",
      ),
    ],
    vocational: [
      t(
        "ما الحرفة التي يحتاجها السوق المحلي؟",
        "Which trade is in demand locally?",
      ),
      t(
        "حدّد المنطقة والفئة المستهدفة، واذكر أمثلة من الطلب على المنتجات أو خدمات الصيانة في المنطقة. راجع مع فريقك إمكان الوصول إلى الأدوات والخامات بعد التدريب.",
        "Name the area and target group. Give examples of local demand for products or repairs. Consider whether participants can access tools and materials after training.",
      ),
    ],
    consulting: [
      t(
        "ما القرار الذي ستتخذه بناءً على الاستشارة؟",
        "Which decision will the advice inform?",
      ),
      t(
        "صف ما جُرّب حتى الآن ومَن سيستخدم التوصيات. حدّد المخرج المناسب للقرار، مثل تشخيص فجوات الأداء أو تصميم خطة تدريب أو مراجعة مؤشرات مشروع.",
        "Describe what you have tried and who will act on the advice. Choose a useful output such as a skills gap assessment, a training plan or a review of project indicators.",
      ),
    ],
    equipment: [
      t("ما الذي يحتاجه كل مشارك؟", "What does each participant need?"),
      t(
        "فرّق بين الأدوات الفردية والمعدات المشتركة. أضف العدد ومدة الاستخدام ومكان التسليم، واذكر إن كنت تحتاج إلى تركيب أو دعم فني في الموقع.",
        "Separate individual tools from shared equipment. Include quantities, rental period and delivery location, and mention any installation or on-site support needs.",
      ),
    ],
    venues: [
      t(
        "كيف سيتحرك المشاركون أثناء الجلسة؟",
        "How will participants use the room?",
      ),
      t(
        "اذكر عدد الحضور وتوقيت الجلسات. وضّح إن كان النشاط يحتاج إلى طاولات عمل جماعية أو ترتيب صفّي، وأضف متطلبات الوصول والعرض والاتصال.",
        "Include attendance and session times. Specify whether you need group tables or classroom rows, and add access, projection and internet requirements.",
      ),
    ],
    logistics: [
      t("ماذا يجب أن يصل، ومتى؟", "What needs to arrive, and when?"),
      t(
        "قسّم احتياجاتك بحسب الموقع واليوم. اذكر نقطة الاستلام والجهة المسؤولة عنه، وبيّن المواد التي تحتاج إلى تخزين أو إعادة نقل بعد الفعالية.",
        "Group supplies by location and date. Include the handover point, responsible team and anything requiring storage or return transport after the event.",
      ),
    ],
    centres: [
      t("أين يتجمّع المتدربون؟", "Where are learners based?"),
      t(
        "حدّد المديرية وأقرب موقع يسهل الوصول إليه وعدد المتدربين في كل فترة. تُدرس إمكانية تشغيل المركز وفق سلامة الموقع وتوفر الكهرباء والاتصال وطبيعة الأنشطة.",
        "Specify the district, a convenient site and group size per shift. Feasibility depends on safe access, power, connectivity and planned activities.",
      ),
    ],
  };
  const [heading, body] = questions[service] || [];
  return heading ? (
    <div className="folio-scope">
      <ClipboardList size={32} />
      <div>
        <span>{t("عند إعداد طلبك", "Preparing your brief")}</span>
        <h3>{heading}</h3>
        <p>{body}</p>
      </div>
    </div>
  ) : null;
}

function FieldList({ rows }: { rows: string[][] }) {
  return (
    <dl className="folio-fields">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
function More({ entries, title }: { entries: Entry[]; title?: string }) {
  const { t, id } = useSite();
  const rest = entries.filter((x) => x.id !== id).slice(0, 3);
  return rest.length ? (
    <Section tint title={title || t("قد يهمك أيضًا", "You may also like")}>
      <CardList entries={rest} />
    </Section>
  ) : null;
}
function Source() {
  const { t } = useSite();
  return (
    <aside className="source">
      {t(
        "تخص هذه الأرقام مشروع المساعدات الغذائية مقابل التدريب وحده. نشرت عدن الغد تغطية الحفل الختامي في 22 مارس 2023.",
        "These figures refer only to Food Assistance for Training. Aden Al-Ghad reported on the closing event on 22 March 2023.",
      )}
      <a
        href="https://www.adngad.net/news/673627"
        target="_blank"
        rel="noreferrer"
      >
        {t("اقرأ التغطية", "Read the report in Arabic")}
        <ExternalLink size={15} />
      </a>
    </aside>
  );
}
function Detail({ entry: x }: { entry: Entry }) {
  const { t, data, id, titles } = useSite();
  const { group: g, items, img } = x;
  const [plan, setPlan] = useState("");
  const course = g === "training",
    expert = g === "experts",
    venue = g === "venues",
    equipment = g === "equipment",
    project = g === "projects";
  const demo = expert || venue || equipment;
  const type = g === "services" ? id.split("/")[1] : project ? "vocational" : g;
  const ask: Record<string, string> = {
    training: t("طلب التسجيل", "Register interest"),
    consulting: t("اطلب استشارة", "Request advice"),
    capacity: t("اطلب برنامجًا مخصصًا", "Request tailored training"),
    vocational: t("اطلب تنفيذ مشروع", "Plan a project"),
    equipment: t("اطلب معدات", "Request equipment"),
    venues: t("اطلب حجز قاعة", "Request a venue"),
    centres: t("اطلب تجهيز مركز", "Plan a centre"),
    logistics: t("اطلب خدمة لوجستية", "Request logistics"),
  };
  const objectives: Record<string, string> = {
    excel: t(
      "أن تنشئ لوحة تلخّص مؤشرات شهرية وتُظهر التغيّر عند تحديث البيانات.",
      "Build a dashboard that summarises monthly indicators and responds to updated data.",
    ),
    english: t(
      "أن تجري محادثة كاملة في موقف تختاره، وتفهم الأسئلة وتردّ عليها بوضوح.",
      "Hold a conversation in a setting of your choice, understand questions and respond clearly.",
    ),
    accounts: t(
      "أن تسجّل معاملات مشروع صغير وتستخرج منها ميزان مراجعة وتفسّر الأرصدة.",
      "Record a small business’s transactions, prepare a trial balance and interpret balances.",
    ),
    lab: t(
      "أن تُعدّ تقريرًا يتضمن جدولًا وعرضًا موجزًا وتحفظ ملفاته في مجلد مشترك.",
      "Prepare a report with a table and slides and organise the files in a shared folder.",
    ),
    firstaid: t(
      "أن تميّز علامات الخطر وتشرح للمختص حالة المصاب في تمرين محاكاة.",
      "Recognise warning signs and report a casualty’s condition during a simulation.",
    ),
    strategy: t(
      "أن تصوغ خطة لفريقك وتحدد مسؤولًا ومؤشر نجاح لكل مهمة.",
      "Assign an owner and a measure of success to each task in a team plan.",
    ),
    business: t(
      "أن تحسب التكلفة الكلية لمنتج واحد وتقارن بين خيارات تسعيره.",
      "Estimate the full cost of a single product and compare pricing options.",
    ),
    welding: t(
      "أن تحدد وسائل الوقاية المناسبة وتتعرف على عيوب الوصلات الشائعة.",
      "Identify suitable protective equipment and common joint defects.",
    ),
    speaking: t(
      "أن تقدّم فكرة في ثلاث دقائق وتجيب عن أسئلة الجمهور.",
      "Present an idea in three minutes and respond to audience questions.",
    ),
    planning: t(
      "أن تُعدّ قائمة أولويات تدريبية مستندة إلى أدلة من موقع العمل.",
      "Create a list of training priorities based on workplace evidence.",
    ),
  };
  const reading = data.articles.find((story) => story.target === x.id);
  const firstThree = data.courses.slice(0, 3).includes(x);
  const related =
    g === "services"
      ? data.services.filter((s) =>
          type === "venues" || type === "equipment"
            ? [
                "services/logistics",
                "services/centres",
                "services/venues",
                "services/equipment",
              ].includes(s.id)
            : true,
        )
      : course
        ? data.courses
            .filter((y) => y !== x)
            .sort((a, b) => {
              function match(y: Entry) {
                return (
                  Number(y.category === x.category) * 2 +
                  Number(y.mode === x.mode)
                );
              }
              return match(b) - match(a);
            })
        : data.all.filter((y) => y.group === g);
  const target = t("الفئة المستهدفة", "Who it is for");
  const photos: Record<string, string[]> = {
    vocational: ["welding", "business", "sewing"],
    venues: [
      img === "board" ? "board" : "hall",
      "projector",
      venue ? "audio" : "board",
    ],
    centres: ["field", "chairs", "lab"],
    logistics: ["warehouse", "trucks", "tools"],
  };
  if (g === "news") {
    const other: Record<string, string[]> = {
      welding: ["tools", "sewing"],
      online: ["english", "speaking"],
      excel: ["lab", "planning"],
      accounts: ["online", "english"],
      laptop: ["accounts", "planning"],
      sewing: ["business", "tools"],
      meeting: ["strategy", "class"],
    };
    return (
      <>
        <Mast img={img} desc={x.intro} label={x.category}>
          <div className="folio-dateline">
            {x.date && (
              <span>
                <CalendarDays size={17} />
                {x.date}
              </span>
            )}
            <span>
              <Timer size={17} />
              {t("وقت القراءة", "Reading time")}{" "}
              {Math.max(
                1,
                Math.ceil(items.join(" ").split(/\s+/).length / 180),
              )}{" "}
              {t("د", "min")}
            </span>
            <Share />
          </div>
        </Mast>
        <article className="folio-article wrap">
          <div>
            {items.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ArticleExercise />
            {img === "welding" ? (
              <Source />
            ) : ["news/academy", "news/language"].includes(id) ? (
              <aside className="source">
                {t(
                  "استنادًا إلى إعلانات البرامج التدريبية للأكاديمية.",
                  "Based on the Academy’s course announcements.",
                )}
              </aside>
            ) : null}
          </div>
          <aside>
            <div className="eyebrow">{t("للاستزادة", "Further reading")}</div>
            <TextLink path={x.target} />
            <Gallery images={[img, ...(other[img] || ["class", "lab"])]} />
          </aside>
        </article>
        <More entries={related} title={t("اقرأ أيضًا", "More stories")} />
      </>
    );
  }
  return (
    <>
      <Mast
        img={img}
        desc={x.intro}
        label={
          demo
            ? t("نموذج توضيحي", "Illustrative example")
            : project
              ? x.category + " · 2023"
              : undefined
        }
      >
        {!expert && (
          <div className="buttons">
            <Button path="#form">{ask[type]}</Button>
            {course && (
              <a href="#curriculum" className="folio-syllabus">
                {t("محاور البرنامج", "Course outline")} <LibraryBig size={19} />
              </a>
            )}
            {type === "centres" ? (
              <Button secondary path="#planner">
                {t("خطّط مساحتك", "Plan your space")}
              </Button>
            ) : project ? (
              <a href="#impact" className="folio-syllabus">
                <MapPinned size={19} />
                {t("خريطة الأثر", "Impact map")}
              </a>
            ) : (
              !course && (
                <Button secondary path="request#quote">
                  {t("اطلب عرض سعر", "Request quote")}
                </Button>
              )
            )}
          </div>
        )}
      </Mast>
      {project ? (
        <>
          <Section
            title={t("عن المشروع", "Project brief")}
            label={t("اليمن", "Yemen") + " / 2023"}
          >
            <div className="split align-top folio-case">
              <FieldList
                rows={[
                  [
                    t("الهدف", "Objective"),
                    t(
                      "دعم سبل العيش بتطوير المهارات المهنية مع توفير مساعدات غذائية.",
                      "Support livelihoods by pairing vocational skills with food assistance.",
                    ),
                  ],
                  [target, x.target],
                  [
                    t("التمويل", "Funding"),
                    t("برنامج الأغذية العالمي", "World Food Programme"),
                  ],
                  [
                    t("الشريك", "Project partner"),
                    t("المؤسسة الطبية الميدانية", "Field Medical Foundation"),
                  ],
                  [
                    t("فترة التدريب", "Training period"),
                    t("44 يومًا", "44 days"),
                  ],
                  [
                    t("النطاق الجغرافي", "Coverage"),
                    regions(t).join(t("، ", ", ")),
                  ],
                  [
                    t("مجالات المشروع", "Project themes"),
                    items.join(t("، ", ", ")),
                  ],
                ]}
              />
              <div>
                <Gallery images={photos.vocational} />
                <Source />
              </div>
            </div>
          </Section>
          <div id="impact">
            <Impact />
          </div>
        </>
      ) : null}
      {course && (
        <Section anchor="curriculum">
          <div className="folio-lesson">
            <div>
              <div className="eyebrow">
                {firstThree
                  ? t("من إعلانات الأكاديمية", "From Academy announcements")
                  : t("مسار تدريبي مقترح", "Proposed programme")}
              </div>
              <h2>{t("ماذا ستتعلّم؟", "What will you learn?")}</h2>
              <p>{objectives[img]}</p>
              <h3>{t("محاور مقترحة", "Suggested modules")}</h3>
              <ol className="folio-units" role="list">
                {items.map((item, i) => (
                  <li key={item}>
                    <b aria-hidden>{number(i + 1)}</b>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
              {reading && (
                <div className="folio-course-reading">
                  <img src={photo(reading.img)} alt="" loading="lazy" />
                  <div>
                    <span>
                      {t("قراءة مرتبطة بالبرنامج", "Related reading")}
                    </span>
                    <TextLink path={reading.id} />
                  </div>
                </div>
              )}
              <Share />
            </div>
            <div className="folio-facts folio-guide">
              <h3>
                <GraduationCap />
                {t("دليل المتدرّب", "Learner guide")}
              </h3>
              <FieldList
                rows={[
                  [target, x.target],
                  [
                    t("آلية التدريب", "Delivery"),
                    img === "accounts"
                      ? t("عن بُعد عبر زوم", "Online via Zoom")
                      : img === "english"
                        ? t(
                            "جلسات فردية مباشرة عن بُعد",
                            "Live one-to-one sessions",
                          )
                        : t(
                            "لقاءات حضورية وتمارين تطبيقية مقترحة",
                            "Proposed in-person sessions and exercises",
                          ),
                  ],
                  [t("المتطلبات", "Requirements"), x.req!],
                  [
                    t("المدة والمدرّب", "Duration and trainer"),
                    img === "english"
                      ? t(
                          "12 جلسة شهريًا وفق الإعلان. يُحدّد المدرّب عند تأكيد الدفعة.",
                          "12 sessions per month per announcement. Tutor to be confirmed.",
                        )
                      : t(
                          "تُحدّد التفاصيل عند تأكيد الدفعة.",
                          "To be confirmed for each intake.",
                        ),
                  ],
                  [
                    t("التسجيل", "Registration"),
                    t(
                      "حدّد مستواك في النموذج، وتواصل مع الأكاديمية لتأكيد التوفر.",
                      "Choose your level in the form and contact the Academy to confirm availability.",
                    ),
                  ],
                ]}
              />
            </div>
          </div>
        </Section>
      )}
      {expert && (
        <>
          <Section
            title={t("الملف المهني التجريبي", "Sample professional profile")}
          >
            <div className="split">
              <FieldList
                rows={[
                  [
                    t("الاسم والصورة", "Name and photo"),
                    t(
                      "بانتظار الملف المعتمد من الأكاديمية",
                      "Pending an approved profile",
                    ),
                  ],
                  [t("التخصص", "Specialism"), x.category],
                  [
                    t("المؤهلات والخبرة", "Qualifications and experience"),
                    t(
                      "تُضاف بعد مراجعة السيرة المهنية",
                      "To be added after professional review",
                    ),
                  ],
                  [
                    t(
                      "مجالات التدريب والاستشارات",
                      "Training and consulting areas",
                    ),
                    items.join(t("، ", ", ")),
                  ],
                ]}
              />
              <div className="folio-facts">
                <div className="eyebrow">
                  {t("برنامج مرتبط بالتخصص", "Programme in this field")}
                </div>
                <h3>{titles[x.target]}</h3>
                <p>{data.courses.find((y) => y.id === x.target)?.intro}</p>
                <TextLink path={x.target}>
                  {t("استكشف البرنامج", "Explore course")}
                </TextLink>
              </div>
            </div>
          </Section>
        </>
      )}
      {(equipment || venue) && (
        <Section title={t("مواصفات مقترحة", "Suggested specifications")}>
          <div className="split">
            <FieldList
              rows={[
                [t("التصنيف", "Category"), x.category],
                [t("الاستخدامات", "Uses"), x.target],
                [t("التجهيزات", "Features"), items.join(" · ")],
                ...(venue
                  ? [
                      [
                        t("السعة والموقع", "Capacity and location"),
                        t(
                          "بحسب عدد المشاركين والمنطقة المطلوبة وبعد تأكيد القاعة.",
                          "Subject to venue confirmation, group size and requested area.",
                        ),
                      ],
                    ]
                  : []),
              ]}
            />
            <div>
              <p>
                {t(
                  "بيانات وصور توضيحية. يخضع التوفر والمدة والتكلفة لتأكيد الأكاديمية بعد مراجعة الطلب.",
                  "Illustrative images and data. Availability, duration and costs require confirmation after review.",
                )}
              </p>
              {venue ? (
                <Gallery images={photos.venues} />
              ) : (
                <TextLink path="services/venues">
                  {t("استكشف القاعات", "Explore venues")}
                </TextLink>
              )}
            </div>
          </div>
        </Section>
      )}
      {g === "services" && (
        <>
          <Section anchor="approach">
            <div className="folio-service-plan">
              <div>
                <div className="eyebrow">
                  {t("منهجية مقترحة", "Proposed approach")}
                </div>
                <h2>{t("مراحل التنفيذ", "Delivery stages")}</h2>
                <p>
                  <UsersRound size={22} />
                  {x.target}
                </p>
              </div>
              <ol role="list" className="folio-stages">
                {items.map((item, i) => (
                  <li key={item}>
                    <b aria-hidden>{number(i + 1)}</b>
                    {item}
                  </li>
                ))}
              </ol>
              <Scope service={type} />
            </div>
          </Section>
          {type === "centres" && (
            <CentrePlanner
              onApply={(s) => {
                setPlan(s);
                document.getElementById("form")?.scrollIntoView();
              }}
            />
          )}
          {type === "equipment" && (
            <Section tint title={t("دليل المعدات", "Equipment catalogue")}>
              <p>
                {t(
                  "أمثلة للمواصفات المطلوبة وليست قائمة مخزون مؤكدة.",
                  "Sample specifications only. Availability is unconfirmed.",
                )}
              </p>
              <Directory entries={data.equipment} />
            </Section>
          )}
          {type === "venues" && (
            <Section tint title={t("نماذج القاعات", "Sample layouts")}>
              <p>
                {t(
                  "تُراجع السعة والتجهيزات والموقع عند طلب الحجز. الصور توضيحية.",
                  "Confirm capacity, facilities and location on enquiry. Illustrative photos.",
                )}
              </p>
              <CardList entries={data.venues} />
              <div className="mt-9">
                <TextLink path="services/logistics">
                  {t("اطلب خدمات لوجستية", "Request logistics")}
                </TextLink>
              </div>
            </Section>
          )}
          {["capacity", "vocational"].includes(type) && <Impact />}
          {photos[type] && (
            <Section title={t("معرض الصور", "Gallery")}>
              <Gallery images={photos[type]} />
            </Section>
          )}
        </>
      )}
      {!expert && (
        <Section tint>
          <div className="split align-top folio-enquiry">
            <div>
              <div className="eyebrow">{titles.contact}</div>
              <h2>{ask[type]}</h2>
              <p>{x.name}</p>
              <ContactInfo />
              {type === "centres" && (
                <TextLink path="request#quote">
                  {t(
                    "اطلب عرضًا فنيًا وماليًا",
                    "Request a technical and financial proposal",
                  )}
                </TextLink>
              )}
            </div>
            <Form initial={type} subject={x.name} plan={plan} />
          </div>
        </Section>
      )}
      {course && <Questions online={x.mode === data.online} />}
      {project ? (
        <More
          entries={[...data.articles.slice(0, 1), ...data.services.slice(0, 2)]}
          title={t(
            "التغطية والخدمات المرتبطة",
            "Related reporting and services",
          )}
        />
      ) : (
        <More
          entries={related}
          title={course ? t("برامج أخرى", "Other programmes") : undefined}
        />
      )}
    </>
  );
}
function Questions({ online = false }: { online?: boolean }) {
  const { t } = useSite();
  return (
    <FAQ
      items={[
        [
          t("كيف ألتحق بالبرنامج؟", "How do I enrol?"),
          t(
            "راجع متطلبات البرنامج ثم تواصل مع الأكاديمية لتأكيد الدفعة. نموذج التسجيل هنا للتجربة فقط.",
            "Check the requirements and contact the Academy to confirm an intake. The form is for demonstration only.",
          ),
        ],
        [
          t("كيف أعرف الموعد والرسوم؟", "Where can I find dates and fees?"),
          t(
            "تُحدّد المواعيد والرسوم لكل دفعة. يمكنك الاستفسار هاتفيًا قبل التسجيل.",
            "Schedules and fees vary by intake. Call before registering.",
          ),
        ],
        online
          ? [
              t(
                "ماذا أحتاج للتعلم عن بُعد؟",
                "What do I need to study remotely?",
              ),
              t(
                "جهاز متصل بالإنترنت وسماعة وميكروفون. راجع صفحة البرنامج لمعرفة التطبيق المطلوب.",
                "An internet-connected device, headphones and microphone. See the course page for software requirements.",
              ),
            ]
          : [
              t("كيف أطلب إفادة أو شهادة؟", "How can I request documentation?"),
              t(
                "تواصل مع الأكاديمية باسم البرنامج والدفعة. لا يصدر الموقع شهادات.",
                "Contact the Academy with your course and intake details. This site does not issue certificates.",
              ),
            ],
      ]}
    />
  );
}
function Principles({ rows }: { rows: string[][] }) {
  return (
    <div className="folio-values">
      {rows.map(([heading, body], i) => {
        const Icon = [Compass, Flag, UsersRound, Layers3][i];
        return (
          <div key={heading}>
            <Icon size={32} strokeWidth={1.6} />
            <div>
              <h3>{heading}</h3>
              <p>{body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
function About() {
  const { t, titles, data } = useSite();
  return (
    <>
      <Mast
        img="aden"
        desc={t(
          "من البريقة في عدن، تُقدّم أكاديمية فيوتشر ليدرز للتدريب والتأهيل والاستشارات برامج للأفراد والمؤسسات، وتدعم المشاريع التنموية بخدمات التوريد والتجهيز.",
          "Based in Al Buraiqah, Aden, Future Leaders Academy trains individuals and teams and supports development projects through consulting, procurement and logistics.",
        )}
        label={t("مكان وإنسان", "People and place")}
      />
      <Section
        title={t("رؤيتنا ورسالتنا", "Vision and mission")}
        label={t("صياغة مقترحة للمراجعة", "Proposed wording for review")}
      >
        <Principles
          rows={[
            [
              t("الرؤية", "Vision"),
              t(
                "أن يجد كل متعلم في اليمن مسارًا عمليًا يصل بين قدراته وفرص العمل في مجتمعه.",
                "Every learner in Yemen can find a practical path from their skills to opportunities in their community.",
              ),
            ],
            [
              t("الرسالة", "Mission"),
              t(
                "تصميم تجارب تدريبية مرتبطة باحتياجات الأفراد والمؤسسات، وتهيئة البيئة المناسبة لتطبيق المهارات.",
                "Design learning around individual and institutional needs and create the conditions to practise new skills.",
              ),
            ],
            [
              t("القيم", "Values"),
              t(
                "احترام المتعلم، تكافؤ الفرص، المسؤولية، والتعلّم المستمر.",
                "Respect for learners, equal access, accountability and continuous learning.",
              ),
            ],
            [
              t("الأهداف", "Goals"),
              t(
                "توسيع فرص التأهيل، مساعدة الفرق على تحسين الأداء، ودعم العمل والإنتاج المحلي.",
                "Widen access to training, improve team performance and support local enterprise.",
              ),
            ],
          ]}
        />
      </Section>
      <Section tint>
        <Intro
          img="strategy"
          label={t("فلسفة التدريب", "Teaching philosophy")}
          title={t(
            "التعلّم من مهام الحياة والعمل",
            "Learning through real tasks",
          )}
          body={t(
            "في درس الإنجليزية مثلًا، يختار المتدرّب موقفًا يواجهه في عمله كمكالمة مع عميل. يجرّب المحادثة، ويناقش مع المدرّب ما صعُب عليه ثم يعيدها بصياغة أوضح. هكذا يمكن أن تتحوّل ملاحظات المدرّب إلى مهارة يستخدمها المتدرّب في اليوم التالي.",
            "Take an English lesson. A learner might pick a familiar situation such as a call with a client. They rehearse it, discuss difficult moments with the tutor and try again using clearer phrasing. That turns feedback into a skill they can use the next day.",
          )}
        >
          <TextLink path="experts" />
        </Intro>
      </Section>
      <Section title={t("محطات من مسيرة الأكاديمية", "Academy milestones")}>
        <div className="folio-timeline">
          <b>2015</b>
          <div>
            <h3>
              {t(
                "افتتاح الأكاديمية في البريقة",
                "The Academy opens in Al Buraiqah",
              )}
            </h3>
            <p>
              {t(
                "في مارس 2015 افتتحت الأكاديمية أبوابها في الشارع العام بمديرية البريقة في عدن. شملت برامجها الحاسوب واللغات والإدارة والمحاسبة والإسعافات الأولية.",
                "The Academy opened in March 2015 on the main road in Al Buraiqah, Aden. Early programmes covered computing, languages, management, accounting and first aid.",
              )}
            </p>
            <a
              href="https://www.adngad.net/news/155294"
              className="textlink"
              target="_blank"
              rel="noreferrer"
            >
              {t(
                "خبر الافتتاح في عدن الغد",
                "Opening report in Aden Al-Ghad (Arabic)",
              )}
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
        <div className="folio-timeline">
          <b>2023</b>
          <div>
            <h3>{data.project.name}</h3>
            <p>{data.project.intro}</p>
            <TextLink path={data.project.id}>
              {t("اطّلع على الأثر الجغرافي", "Explore geographic reach")}
            </TextLink>
          </div>
        </div>
      </Section>
      <Impact />
      <Section
        title={t(
          "مجالات الخبرة والتجهيزات التشغيلية",
          "Expertise and operational resources",
        )}
      >
        <ServiceList />
      </Section>
    </>
  );
}
function Learning() {
  const { t, data } = useSite();
  const [show, set] = useState(false);
  return (
    <>
      <Mast
        img="online"
        desc={t(
          "اختر ما تريد تعلّمه من المنزل، وراجع أدوات المشاركة ومتطلبات كل مسار قبل أن تبدأ.",
          "Learn from home. Review the tools and requirements for each pathway before you start.",
        )}
      >
        <div className="buttons">
          <Button path="#catalog">{t("تصفّح البرامج", "Browse courses")}</Button>
          {platformUrl ? (
            <a className="button secondary" href={platformUrl}>
              Thinkific <ExternalLink />
            </a>
          ) : (
            <button
              className="button secondary"
              aria-expanded={show}
              onClick={() => set(!show)}
            >
              {t("دخول المنصة", "Enter platform")}
              <ExternalLink size={17} />
            </button>
          )}
        </div>
        {!platformUrl && (
          <small className="block mt-5" role="status">
            {show
              ? t(
                  "منصة Thinkific غير متصلة بعد. يمكنك استعراض الدورات وتقديم طلب تجريبي أدناه.",
                  "Thinkific is not connected. Browse courses and try the registration form below.",
                )
              : t(
                  "الربط بمنصة Thinkific قيد الإعداد.",
                  "Thinkific connection pending.",
                )}
          </small>
        )}
      </Mast>
      <Section title={t("ابدأ التعلّم عن بُعد", "Start learning remotely")}>
        <p>
          {t(
            "توفر الجلسات المباشرة فرصة للتفاعل وطرح الأسئلة من أي مكان. يتيح المسار الفردي في الإنجليزية اختيار أوقات مناسبة بالاتفاق مع المدرّب.",
            "Join live discussions and ask questions wherever you are. Individual English lessons allow you to arrange times with your tutor.",
          )}
        </p>
        <Steps
          items={t(
            "اختر برنامجك وراجع المتطلبات|استفسر عن الموعد والتسجيل|جهّز جهازك واختبر الاتصال|استخدم رابط الجلسة بعد تأكيد الالتحاق",
            "Choose a course and review requirements|Ask about timing and enrolment|Test your device and connection|Use the session link after confirmation",
          ).split("|")}
        />
      </Section>
      <Section
        anchor="catalog"
        tint
        title={t("برامج إلكترونية", "Online programmes")}
      >
        <Directory
          entries={data.courses.filter((x) => x.mode === data.online)}
        />
      </Section>
      <Questions online />
    </>
  );
}
export function Pages() {
  const { id, t, titles, data, url } = useSite();
  if (requestPages[id]) return <RequestPage />;
  const item = data.all.find((x) => x.id === id);
  if (item) return <Detail entry={item} />;
  switch (id) {
    case "about":
      return <About />;
    case "learning":
      return <Learning />;
    case "training":
      return (
        <>
          <Mast
            img="class"
            desc={t(
              "استكشف الدورات والدبلومات الحضورية وعن بُعد، واختر المهارة التي تريد تطبيقها في عملك.",
              "Browse in-person and online courses and diplomas. Choose a skill to put to work.",
            )}
          >
            <div className="buttons">
              <Button path="#catalog">
                {t("دليل البرامج", "Course directory")}
              </Button>
              <TextLink path="learning" />
            </div>
          </Mast>
          <Section
            anchor="catalog"
            title={t("دليل البرامج", "Course directory")}
          >
            <p className="folio-notice">
              {t(
                "أعلنت الأكاديمية عن الإكسل والإنجليزية والمحاسبة. بقية المسارات مقترحة، وتُؤكَّد مواعيد الدفعات بالتواصل مع الأكاديمية.",
                "The Academy has advertised Excel, English and accounting. Other courses are proposed. Contact the Academy to check dates.",
              )}
            </p>
            <Directory entries={data.courses} />
          </Section>
        </>
      );
    case "services":
      return (
        <>
          <Mast
            img="planning"
            desc={t(
              "من إعداد فريق العمل إلى تشغيل مركز تدريبي، حدّد نطاق مشروعك واستعرض خدمات التدريب والاستشارات والتجهيز.",
              "Plan your project from team development to running a training centre. Explore training, advisory and operational services.",
            )}
          >
            <div className="buttons">
              <Button path="request#quote">
                {t("اطلب عرضًا فنيًا وماليًا", "Request a proposal")}
              </Button>
              <Button secondary path="partners">
                {t("فرص التعاون", "Partnerships")}
              </Button>
            </div>
          </Mast>
          <Section title={t("كيف يمكننا مساعدتك؟", "How can we help?")}>
            <ServiceList />
          </Section>
          <Section tint>
            <Intro
              img="field"
              label={t("التدريب الميداني", "Field training")}
              title={t(
                "مركز مؤقت أقرب إلى المتدرّبين",
                "Bring training closer to learners",
              )}
              body={t(
                "تبدأ خطة المركز من نوع النشاط وعدد الحضور. اختر معمل حاسوب أو ورشة مهنية أو قاعة تفاعلية، وراجع احتياجات كل مساحة قبل إعداد طلب مؤسستك.",
                "Start by identifying the activity and group size. Choose a lab, a workshop or a classroom and review the setup before preparing your organisation’s brief.",
              )}
            >
              <TextLink path="services/centres#planner">
                {t("جرّب مخطّط المركز", "Try the centre planner")}
              </TextLink>
            </Intro>
          </Section>
        </>
      );
    case "experts":
      return (
        <>
          <Mast
            img="team"
            desc={t(
              "استكشف التخصصات والبرامج المرتبطة بها. الملفات المعروضة نماذج تجريبية بانتظار اعتماد بيانات المدربين.",
              "Explore subject areas and related programmes. These sample profiles await approved trainer information.",
            )}
          />
          <Section title={t("دليل التخصصات", "Fields of expertise")}>
            <Directory entries={data.experts} />
          </Section>
        </>
      );
    case "projects":
      return (
        <>
          <Mast
            img="solar"
            desc={t(
              "تعرّف على نطاق مشاريع التدريب والتنمية في اليمن من خلال بيانات كل مشروع والمحافظات التي شملها.",
              "Explore training and development in Yemen through project-specific results and coverage.",
            )}
          >
            <div className="buttons">
              <Button path="#catalog">
                {t("استعرض المشاريع", "Browse projects")}
              </Button>
              <Button secondary path="#impact">
                <MapPinned size={18} />
                {t("خريطة الأثر", "Impact map")}
              </Button>
            </div>
          </Mast>
          <Section
            anchor="catalog"
            title={t("مشاريع مختارة", "Selected projects")}
          >
            <Directory entries={[data.project]} project />
          </Section>
          <div id="impact">
            <Impact />
          </div>
        </>
      );
    case "news":
      return (
        <>
          <div className="wrap folio-newsroom">
            <Breadcrumb />
            <h1>{titles.news}</h1>
          </div>
          <div className="wrap folio-lead">
            <img
              fetchPriority="high"
              src={photo(data.articles[0].img)}
              alt=""
            />
            <div>
              <div className="eyebrow">{t("الخبر الرئيسي", "Lead story")}</div>
              <h2>{data.articles[0].name}</h2>
              <p>{data.articles[0].intro}</p>
              <div className="buttons">
                <Button path={data.articles[0].id}>
                  {t("اقرأ الخبر", "Read story")}
                </Button>
                <Button secondary path="#newsroom">
                  {t("كل المقالات", "All articles")}
                </Button>
              </div>
            </div>
          </div>
          <Section anchor="newsroom" title={t("الأخبار والمعرفة", "Newsroom")}>
            <Directory
              entries={data.articles}
              featuredId={data.articles[0].id}
            />
          </Section>
        </>
      );
    case "partners":
      return (
        <>
          <Mast
            img="partner"
            desc={t(
              "تبدأ الشراكة بتحديد احتياج مشترك وتوزيع أدوار التنفيذ والتمويل والمتابعة.",
              "Start with a shared need and agree who will deliver, fund and monitor the work.",
            )}
          >
            <Button path="#form">
              {t("اقترح شراكة", "Propose a partnership")}
            </Button>
          </Mast>
          <Section title={t("فرص التعاون المشترك", "Ways to collaborate")}>
            <div className="split align-top">
              <Pathways
                links={[
                  [
                    "services/capacity",
                    t(
                      "لنحدّد مع فريقك المهارات التي تحتاج إلى تطوير.",
                      "Identify the skills your team needs.",
                    ),
                  ],
                  [
                    "services/vocational",
                    t(
                      "اختر منطقةً وحرفةً تلائم احتياجات السوق.",
                      "Identify a location and trade suited to local demand.",
                    ),
                  ],
                  [
                    "services/consulting",
                    t(
                      "ناقش تحدّيات مشروعك وخيارات قياس النتائج.",
                      "Explore project challenges and ways to measure results.",
                    ),
                  ],
                  [
                    "services/logistics",
                    t(
                      "خطّط للمشتريات والتسليم ودعم الفعاليات.",
                      "Plan procurement, delivery and event support.",
                    ),
                  ],
                ]}
              />
              <div className="folio-facts">
                <div className="eyebrow">
                  {t("تجربة من اليمن", "A project in Yemen")} · 2023
                </div>
                <h3>{data.project.name}</h3>
                <p>
                  {t(
                    "في عام 2023 شمل التدريب المهني ست محافظات يمنية ضمن مشروع موّله برنامج الأغذية العالمي بالشراكة مع المؤسسة الطبية الميدانية.",
                    "In 2023, vocational training reached six governorates in Yemen as part of a project funded by the World Food Programme in partnership with the Field Medical Foundation.",
                  )}
                </p>
                <TextLink path={data.project.id}>
                  {t("استعرض المشروع", "Explore the project")}
                </TextLink>
              </div>
            </div>
          </Section>
          <Section tint>
            <div className="split align-top">
              <div>
                <h2>{t("حدّد دور مؤسستك", "Define your role")}</h2>
                <p>
                  {t(
                    "اذكر في مقترحك الفئة التي تريد الوصول إليها، وما يمكن لفريقك توفيره من خبرة أو موارد، والدور الذي تتصوّره للأكاديمية في التنفيذ والمتابعة.",
                    "Describe who you want to reach, the expertise or resources your team can offer, and how you see the Academy contributing to delivery and follow-up.",
                  )}
                </p>
                <ContactInfo />
              </div>
              <Form initial="partners" />
            </div>
          </Section>
        </>
      );
    case "students":
      return (
        <>
          <Mast
            img="lab"
            desc={t(
              "من اختيار البرنامج إلى طلب الإفادات بعد التدريب، اجمع تفاصيل طلبك وتواصل مع الأكاديمية.",
              "From choosing a programme to requesting documentation, prepare your enquiry and contact the Academy.",
            )}
          >
            <div className="buttons">
              <Button path="#form">{titles.request}</Button>
              <Button secondary path="#follow">
                {t("تابع طلبك", "Track request")}
              </Button>
            </div>
          </Mast>
          <Section title={t("خطوات الالتحاق", "Enrolment steps")}>
            <Steps
              items={t(
                "اختر برنامجًا وراجع متطلباته|استفسر عن المواعيد والرسوم والتوفر|استكمل إجراءاتك مباشرة مع الأكاديمية|تأكد من مكان التدريب أو رابط الجلسة",
                "Choose a programme and check requirements|Confirm dates, fees and availability|Complete registration with the Academy|Confirm the venue or online meeting link",
              ).split("|")}
            />
            <TextLink path="training" />
          </Section>
          <Section tint>
            <div className="split align-top">
              <div id="follow">
                <Track />
                <div className="folio-follow">
                  <h3>
                    {t(
                      "إفادة حضور أو شهادة",
                      "Attendance letter or certificate",
                    )}
                  </h3>
                  <p>
                    {t(
                      "حدّد نوع الوثيقة والبرنامج وفترة الدراسة عند التواصل مع الأكاديمية. يمكنك تجربة نموذج الطلب هنا، ويجري إصدار الوثائق عبر الأكاديمية مباشرة.",
                      "Include the document type, course name and study period when contacting the Academy. You can try the form here. Only the Academy can issue documents.",
                    )}
                  </p>
                  <ContactInfo />
                </div>
              </div>
              <Form initial="students" />
            </div>
          </Section>
          <Section title={t("طوّر مهارتك التالية", "Your next skill")}>
            <CardList
              entries={[data.courses[0], data.courses[1], data.courses[2]]}
            />
          </Section>
          <Questions />
        </>
      );
    case "contact":
    case "request":
      return (
        <>
          <Section tint>
            <div className="split align-top contact-page">
              <div className="folio-contact">
                <Breadcrumb />
                <h1>{titles[id]}</h1>
                <p>
                  {id === "contact"
                    ? t(
                        "للاستفسار عن مواعيد البرامج أو الزيارة، تواصل مع فريق الأكاديمية هاتفيًا أو عبر واتساب.",
                        "For course dates or a visit, contact the Academy by phone or WhatsApp.",
                      )
                    : t(
                        "اختر الخدمة المناسبة لتجهيز طلبك. لتأكيد التفاصيل ومناقشة عرض السعر تواصل مع الأكاديمية مباشرة.",
                        "Select a service to prepare your request. Contact the Academy directly to confirm details and discuss pricing.",
                      )}
                </p>
                <ContactInfo />
                <img
                  fetchPriority="high"
                  src={photo(id === "contact" ? "advisor" : "planning")}
                  alt=""
                />
              </div>
              <Form
                initial={id === "contact" ? "general" : "capacity"}
                switchable
              />
            </div>
          </Section>
          <Section
            title={t("النماذج الإلكترونية", "Request forms")}
            label={t("دليل الطلبات", "Application directory")}
          >
            <div className="request-links">
              {Object.keys(requestPages).map((path, i) => (
                <a href={url(path)} key={path}>
                  <small>{number(i + 1)}</small>
                  {titles[path]}
                  <ArrowUpLeft size={19} />
                </a>
              ))}
            </div>
          </Section>
        </>
      );
    default:
      return (
        <Section>
          <div className="folio-policy">
            <div>
              <Breadcrumb />
              <h1>{titles[id]}</h1>
            </div>
            <div>
              {(id === "privacy"
                ? [
                    [
                      t("بيانات النماذج", "Form data"),
                      t(
                        "تعمل نماذج هذا العرض داخل المتصفح ولا ترسل ما تكتبه إلى الأكاديمية. استخدم بيانات تجريبية وتجنّب إدخال أي معلومات حساسة.",
                        "The demonstration forms run in your browser and do not send your entries to the Academy. Use sample data and avoid entering sensitive information.",
                      ),
                    ],
                    [
                      t("متابعة الطلب", "Request tracking"),
                      t(
                        "يحتفظ المتصفح برقم مرجعي عشوائي في تخزين الجلسة لتجربة متابعة الطلب. ينتهي هذا التخزين عادةً بإغلاق علامة التبويب.",
                        "Your browser stores a random reference in session storage to demonstrate request tracking. Closing the tab normally clears this storage.",
                      ),
                    ],
                    [
                      t("الاتصال المباشر", "Contact and external links"),
                      t(
                        "عند فتح واتساب أو أي خدمة خارجية، تسري سياسة الخصوصية الخاصة بتلك الخدمة. راجع بياناتك قبل مشاركتها مباشرة مع أي طرف.",
                        "When you open WhatsApp or another external service, its own privacy policy applies. Review your information before sharing it directly.",
                      ),
                    ],
                  ]
                : [
                    [
                      t("نطاق الاستخدام", "Site purpose"),
                      t(
                        "هذا الموقع نموذج تعريفي تجريبي لخدمات الأكاديمية وبرامجها. تقديم نموذج لا ينشئ حجزًا أو التزامًا ماليًا، ولا يُعَدّ الرقم التجريبي إثباتًا للتسجيل.",
                        "This demonstration presents the Academy’s services and courses. Completing a form creates no reservation or financial obligation. A demo reference is not proof of registration.",
                      ),
                    ],
                    [
                      t("البرامج والتجهيزات", "Courses and facilities"),
                      t(
                        "تواصل مع الأكاديمية لتأكيد مواعيد الدفعات والرسوم والشهادات والتجهيزات المتاحة ومكان التدريب قبل ترتيب سفرك أو سداد أي مبلغ.",
                        "Confirm dates, fees, certification, facilities and location directly with the Academy before travelling or paying.",
                      ),
                    ],
                    [
                      t("المواد التوضيحية", "Illustrative material"),
                      t(
                        "الصور وملفات التخصص ونماذج القاعات والمعدات توضيحية، ولا توثّق أشخاصًا أو مرافق أو أنشطة بعينها. ترتبط أرقام المشاريع بالمشروع المذكور في كل صفحة.",
                        "Images, specialist profiles, venues and equipment examples are illustrative. They do not document specific people, facilities or activities. Project figures apply only to the named project.",
                      ),
                    ],
                  ]
              ).map(([title, body]) => (
                <div key={title}>
                  <h2>{title}</h2>
                  <p>{body}</p>
                </div>
              ))}
              <TextLink path="contact" />
            </div>
          </div>
        </Section>
      );
  }
}
