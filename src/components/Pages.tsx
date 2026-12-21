import { useState, type ReactNode } from "react";
import { ChevronLeft, UserRound, ExternalLink } from "lucide-react";
import { platformUrl, regions, type Entry } from "@/data/catalog";
import { photo } from "./shared";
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
  const { id, titles, url } = useSite();
  const group = id.split("/")[0];
  const parent = ["equipment", "venues"].includes(group)
    ? "services/" + group
    : group;
  return (
    <section className={"mast mast-" + group}>
      <div className="wrap split">
        <div>
          <div className="crumb">
            <a href={url()}>{titles[""]}</a>
            <ChevronLeft size={15} />
            {id !== parent ? (
              <a href={url(parent)}>{titles[parent]}</a>
            ) : (
              titles[id]
            )}
          </div>
          {label && <div className="eyebrow">{label}</div>}
          <h1>{titles[id]}</h1>
          <p>{desc}</p>
          {children}
        </div>
        {group === "experts" && id !== group ? (
          <div className="avatar">
            <UserRound size={120} />
          </div>
        ) : (
          <img
            fetchPriority="high"
            className={"mast-photo " + img}
            src={photo(img)}
            alt=""
          />
        )}
      </div>
    </section>
  );
}
function FieldList({ rows }: { rows: string[][] }) {
  return (
    <dl>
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
        "المصدر هو ملخص مشروع 2023 الوارد في ملف الأكاديمية المقدّم للتصميم. تبقى الجهة المنفذة وأسماء الشركاء وتفاصيل الأنشطة قيد التحقق من المصادر الأصلية.",
        "Source is the 2023 project summary provided in the design brief. Delivery roles, partners and activity details await verification against original reports.",
      )}
    </aside>
  );
}
function Detail({ entry: x }: { entry: Entry }) {
  const { t, data, id, titles, url } = useSite();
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
  if (g === "news")
    return (
      <>
        <Mast img={img} desc={x.intro} label={x.category}>
          <span>
            {x.date ||
              t("تاريخ النشر غير متاح", "Publication date unavailable")}
          </span>
        </Mast>
        <article className="reading wrap">
          {items.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {img === "welding" ? (
            <Source />
          ) : (
            <aside className="source">
              {t(
                "إعداد تحريري للنموذج استنادًا إلى إعلانات البرامج المرفقة.",
                "Editorial content for this preview based on supplied course announcements.",
              )}
            </aside>
          )}
          <div className="flex justify-between gap-5 flex-wrap">
            <TextLink path={x.target} />
            <Share />
          </div>
          <Gallery
            images={[
              img,
              (
                {
                  welding: "tools",
                  online: "english",
                  excel: "planning",
                  accounts: "online",
                } as Record<string, string>
              )[img],
              "class",
            ]}
          />
        </article>
        <More entries={related} title={t("اقرأ أيضًا", "More stories")} />
      </>
    );
  return (
    <>
      <Mast
        img={img}
        desc={x.intro}
        label={
          demo
            ? t("نموذج توضيحي", "Illustrative example")
            : project
              ? "2023"
              : course
                ? [x.mode, x.kind].join(" · ")
                : undefined
        }
      >
        {!expert && (
          <div className="buttons">
            <Button path="#form">{ask[type]}</Button>
            {!course && (
              <Button secondary path="request#quote">
                {t("اطلب عرض سعر", "Request quote")}
              </Button>
            )}
          </div>
        )}
      </Mast>
      {project ? (
        <>
          <Section title={t("عن المشروع", "Project brief")}>
            <div className="split">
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
                    t("النطاق الجغرافي", "Coverage"),
                    regions(t).join(t("، ", ", ")),
                  ],
                  [t("الأنشطة والنتائج", "Activities and results"), x.intro],
                ]}
              />
              <div>
                <Gallery images={photos.vocational} />
                <Source />
              </div>
            </div>
          </Section>
          <Impact />
        </>
      ) : null}
      {course && (
        <Section>
          <div className="split align-top">
            <div>
              <div className="eyebrow">
                {firstThree
                  ? t("من إعلانات الأكاديمية", "From Academy announcements")
                  : t("مسار تدريبي مقترح", "Proposed programme")}
              </div>
              <h2>{t("الهدف التدريبي", "Learning objective")}</h2>
              <p>{objectives[img]}</p>
              <h3>{t("محاور مقترحة", "Suggested modules")}</h3>
              <Steps items={items} />
            </div>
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
              <div>
                <h3>{t("برنامج مرتبط بالتخصص", "Programme in this field")}</h3>
                <TextLink path={x.target} />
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
              {venue && <Gallery images={photos.venues} />}
            </div>
          </div>
        </Section>
      )}
      {g === "services" && (
        <>
          <Section
            title={t("مراحل التنفيذ", "Delivery stages")}
            label={t("منهجية مقترحة", "Proposed approach")}
          >
            <p>{x.target}</p>
            <Steps items={items} />
            {type === "centres" && (
              <p>
                {t(
                  "يُدرس كل موقع مطلوب داخل اليمن حسب إمكانية الوصول وتوفر الكهرباء والاتصالات وسلامة المشاركين، ويُحدّد نطاق التشغيل مع الجهة الممولة.",
                  "Each proposed location in Yemen is assessed for access, power, connectivity and participant safety. Operational scope is agreed with the funder.",
                )}
              </p>
            )}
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
          <div className="split align-top">
            <div>
              <div className="eyebrow">{titles.contact}</div>
              <h2>{ask[type]}</h2>
              <p>{x.name}</p>
              <ContactInfo />
            </div>
            <Form initial={type} subject={x.name} plan={plan} />
          </div>
        </Section>
      )}
      {course && <Questions />}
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
function About() {
  const { t, titles, data } = useSite();
  return (
    <>
      <Mast
        img="aden"
        desc={t(
          "من البريقة في عدن، تعمل أكاديمية فيوتشر ليدرز في التدريب والتأهيل والتنمية والاستشارات، إلى جانب التوريد والخدمات اللوجستية.",
          "Based in Al Buraiqah, Aden, Future Leaders Academy works in training, development, consulting, procurement and logistics.",
        )}
        label={t("مكان وإنسان", "People and place")}
      />
      <Section
        title={t("رؤيتنا ورسالتنا", "Vision and mission")}
        label={t("صياغة مقترحة للمراجعة", "Proposed wording for review")}
      >
        <FieldList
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
            "تبدأ المنهجية المقترحة بتحديد مهمة يريد المتدرب إتقانها. يجرّبها بإشراف المدرّب، ويتلقى ملاحظات محددة ثم يعيد تطبيقها ويقارن النتيجة.",
            "Our proposed method starts with a task the learner wants to master. They practise with guidance, receive specific feedback and repeat the task to measure improvement.",
          )}
        >
          <TextLink path="experts" />
        </Intro>
      </Section>
      <Section title={t("محطات من مسيرة الأكاديمية", "Academy milestones")}>
        <div className="timeline">
          <b>2023</b>
          <h3>{data.project.name}</h3>
          <p>{data.project.intro}</p>
          <TextLink path={data.project.id}>
            {t("اطّلع على الأثر الجغرافي", "Explore geographic reach")}
          </TextLink>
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
  const { id, t, titles, data } = useSite();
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
            <Button path="#catalog">
              {t("دليل البرامج", "Course directory")}
            </Button>
          </Mast>
          <Section
            anchor="catalog"
            title={t("دليل البرامج", "Course directory")}
          >
            <p>
              {t(
                "تتصدّر الدليل برامج الإكسل والإنجليزية والمحاسبة الواردة في الإعلانات. بقية المسارات مقترحة ولا يدل تسجيل الاهتمام على فتح دفعة.",
                "Featured Excel, English and accounting programmes come from course notices. Other pathways are proposed. Interest forms do not indicate open enrolment.",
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
            <Button path="request#quote">
              {t("اطلب عرضًا فنيًا وماليًا", "Request a proposal")}
            </Button>
          </Mast>
          <Section title={t("كيف يمكننا مساعدتك؟", "How can we help?")}>
            <ServiceList />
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
            <Button path="#catalog">
              {t("استعرض المشاريع", "Browse projects")}
            </Button>
          </Mast>
          <Section
            anchor="catalog"
            title={t("مشاريع مختارة", "Selected projects")}
          >
            <Directory entries={[data.project]} project />
          </Section>
          <Impact />
        </>
      );
    case "news":
      return (
        <>
          <Mast
            img="speaking"
            desc={t(
              "تغطية المشاريع والأنشطة، وقراءات عملية في المهارات والتعلّم.",
              "Project reporting, course activities and practical perspectives on learning.",
            )}
          />
          <Section>
            <Intro
              img="welding"
              label={t("الخبر الرئيسي", "Lead story")}
              title={data.articles[0].name}
              body={data.project.intro}
            >
              <TextLink path={data.articles[0].id}>
                {t("اقرأ الخبر", "Read story")}
              </TextLink>
            </Intro>
          </Section>
          <Section tint title={t("الأخبار والمعرفة", "Newsroom")}>
            <Directory entries={data.articles} />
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
            <Steps
              items={t(
                "تصميم برامج لتأهيل الكوادر|تنفيذ مبادرات التمكين الاقتصادي|تقييم القدرات وتطوير الخطط|تجهيز المواقع والتوريد والدعم اللوجستي",
                "Design workforce programmes|Deliver livelihood initiatives|Assess capacity and improve plans|Set up venues, supplies and logistics",
              ).split("|")}
            />
            <TextLink path={data.project.id} />
          </Section>
          <Section tint>
            <Form initial="partners" />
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
            <Button path="#form">{titles.request}</Button>
          </Mast>
          <Section title={t("خطوات الالتحاق", "Enrolment steps")}>
            <Steps
              items={t(
                "اختر مجالًا وراجع متطلباته|تواصل لتأكيد المواعيد والتوفر|استكمل إجراءاتك مع الأكاديمية|اختر برنامجًا إضافيًا لتطوير مهاراتك",
                "Select a field and check requirements|Contact the Academy about availability|Complete registration with the Academy|Choose a follow-up course",
              ).split("|")}
            />
            <TextLink path="training" />
          </Section>
          <Section tint>
            <div className="split align-top">
              <Track />
              <Form initial="students" />
            </div>
          </Section>
          <Questions />
        </>
      );
    case "contact":
    case "request":
      return (
        <Section>
          <div className="split align-top contact-page">
            <div>
              <div className="eyebrow">
                {t("أكاديمية فيوتشر ليدرز", "Future Leaders Academy")}
              </div>
              <h1>{titles[id]}</h1>
              <p>
                {t(
                  "اختر نوع الطلب للاطلاع على البيانات المطلوبة، أو تواصل مباشرة مع الأكاديمية.",
                  "Select a request to see the information needed, or contact the Academy directly.",
                )}
              </p>
              <ContactInfo />
              <img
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
      );
    default:
      return (
        <Section>
          <div className="reading">
            <h1>{titles[id]}</h1>
            <p>
              {id === "privacy"
                ? t(
                    "هذه نسخة تجريبية. لا تُرسل النماذج بياناتك إلى الأكاديمية. يُحفظ رقم الطلب العشوائي فقط في تخزين الجلسة لتجربة المتابعة حتى إغلاق علامة التبويب. عند فتح واتساب تسري سياسة الخصوصية الخاصة به.",
                    "Forms in this preview do not send personal data to the Academy. Only a random tracking reference is stored in session storage until you close the tab. WhatsApp’s privacy policy applies if you visit WhatsApp.",
                  )
                : t(
                    "هذا نموذج للعرض والمراجعة. تقديم طلب تجريبي لا ينشئ حجزًا أو التزامًا ماليًا. تخضع المواعيد والأسعار والتجهيزات والتفاصيل لاعتماد الأكاديمية. الصور توضيحية ولا تمثّل منشآت أو أشخاصًا محددين.",
                    "This is a design preview. Demo requests create no booking or financial commitment. Schedules, pricing, equipment and details require Academy approval. Images are illustrative and do not represent specific facilities or individuals.",
                  )}
            </p>
            <TextLink path="contact" />
          </div>
        </Section>
      );
  }
}
