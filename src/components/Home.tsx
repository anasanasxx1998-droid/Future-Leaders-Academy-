import { useState, useRef } from "react";
import {
  ChevronRight,
  ChevronLeft,
  ArrowUpLeft,
  Building2,
  ArrowDown,
  MapPin,
  Headphones,
  MonitorPlay,
  ChevronDown,
} from "lucide-react";
import { photo, number } from "./shared";
import {
  Button,
  CardList,
  Impact,
  Section,
  ServiceList,
  TextLink,
  useSite,
} from "./ui";
import { Orbit } from "./Orbit";

function Hero() {
  const { t, en } = useSite();
  const [index, select] = useState(0);
  const start = useRef([0, 0]);
  const slides = [
    {
      img: "campus",
      topic: t("مكان وإنسان", "People and place"),
      first: t("نبني القدرات،", "Building skills."),
      next: t("ونصنع", "Shaping"),
      gold: t("المستقبل", "futures."),
      desc: t(
        "في أكاديمية فيوتشر ليدرز، نُمكّن الأفراد ونطوّر المؤسسات من خلال التدريب والتأهيل والاستشارات.",
        "At Future Leaders Academy, we help people and organisations grow through vocational training, skills development and consulting.",
      ),
      cta: t("استكشف برامجنا", "Explore programmes"),
      path: "training",
    },
    {
      img: "mentor",
      topic: t("بناء القدرات", "Team development"),
      first: t("نطوّر المهارات،", "Stronger teams."),
      next: t("ونعزّز", "Better"),
      gold: t("أداء الفرق", "results."),
      desc: t(
        "نصمّم تدريبًا يناسب مهام فريقك اليومية، من تحديد المهارات المطلوبة إلى قياس التحسّن في العمل.",
        "From identifying skill gaps to measuring performance, we tailor training to your team’s daily work.",
      ),
      cta: t("برامج المؤسسات", "Team training"),
      path: "services/capacity",
    },
    {
      img: "power",
      topic: t("التمكين الاقتصادي", "Economic empowerment"),
      first: t("نتعلّم بالممارسة،", "Practical skills."),
      next: t("ونفتح", "New"),
      gold: t("آفاق العمل", "careers."),
      desc: t(
        "نربط التدريب المهني باحتياجات السوق المحلية، ليتعلّم المشاركون حِرفًا تساعدهم على كسب العيش.",
        "Vocational training rooted in local demand helps people turn new skills into a livelihood.",
      ),
      cta: t("استكشف مشاريعنا", "Explore projects"),
      path: "projects",
    },
  ];
  const s = slides[index];
  const change = (step: number) =>
    select((i) => (i + step + slides.length) % slides.length);
  return (
    <section
      className="hero"
      aria-label={t("أبرز مجالات الأكاديمية", "Academy highlights")}
      onTouchStart={(e) => {
        start.current = [e.touches[0].clientX, e.touches[0].clientY];
      }}
      onTouchEnd={(e) => {
        const x = e.changedTouches[0].clientX - start.current[0],
          y = e.changedTouches[0].clientY - start.current[1];
        if (Math.abs(x) > Math.max(55, Math.abs(y) * 1.6))
          change(x > 0 ? (en ? -1 : 1) : en ? 1 : -1);
      }}
    >
      <div className={"landscape view-" + s.img}>
        <div className="scenery">
          <img key={s.img} src={photo(s.img)} alt="" fetchPriority="high" />
        </div>
        <Orbit />
      </div>
      <div className="wrap hero-in">
        <div className="hero-copy" aria-live="polite" aria-atomic="true">
          <div key={index} className="hero-slide">
            <div className="eyebrow">{s.topic}</div>
            <h1>
              {s.first}
              <br />
              {s.next}{" "}
              <em>
                {s.gold}
                <svg
                  viewBox="0 0 318 20"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M0 16C74 -3 242 -5 312 10Q322 14 310 14C226 7 116 7 5 19Q-2 20 0 16Z"
                  />
                  <path
                    d="M106 15Q225 6 285 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </em>
            </h1>
            <p>{s.desc}</p>
            <div className="buttons">
              <Button path={s.path}>{s.cta}</Button>
              <Button secondary path="request">
                <Building2 size={20} strokeWidth={1.65} />
                {t("اطلب خدمة مؤسسية", "Business enquiry")}
              </Button>
            </div>
          </div>
        </div>
        <div className="sliderbar">
          <a href="#explore" className="scrollhint">
            <span />
            <span>{t("اكتشف المزيد", "Discover more")}</span>
            <ArrowDown size={14} />
          </a>
          <div className="controls" dir="ltr">
            <button
              onClick={() => change(-1)}
              aria-label={t("السابق", "Previous")}
            >
              <ChevronLeft />
            </button>
            <button onClick={() => change(1)} aria-label={t("التالي", "Next")}>
              <ChevronRight />
            </button>
            <b>{number(index + 1)}</b>
            <div className="track">
              {slides.map((x, i) => (
                <button
                  aria-label={x.topic}
                  aria-current={i === index}
                  key={x.img}
                  onClick={() => select(i)}
                />
              ))}
            </div>
            <span>{number(slides.length)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const drawings = [
  <>
    <path d="M13 27v14q15 12 30 0V27M5 22 28 11l23 11-23 11zM50 24v13" />
    <circle cx="50" cy="39" r="2" fill="#f9c508" />
    <path stroke="#dca800" d="m20 39 6 2m2-19 11 5" />
  </>,
  <>
    <rect x="6" y="10" width="44" height="31" rx="4" />
    <path d="M17 49h22m-11-7v6" />
    <path fill="#f9c508" d="m24 18 12 7-12 7z" />
  </>,
  <>
    <path d="M8 48h42M13 48V14l20-6v40M33 21h13v27M20 21h5m-5 7h5m-5 7h5m14-6h2m-2 7h2" />
    <path stroke="#dfa300" d="M20 47v-5h5v5" />
  </>,
  <>
    <path d="m4 29 5 3 9-16-6-3zm48 0-5 3-9-16 6-3zM17 18l8 1M10 32l12 12q4 3 6-1l-5-5 6 6q4 1 5-4l-7-7 8 8q4 0 5-4l-8-8 9 9q4 0 4-5L32 21" />
    <path fill="#f9c508" d="m39 18-9-3q-2-1-5 2l-6 7q1 5 6 3l7-6" />
  </>,
];
function Quick() {
  const { t, url } = useSite();
  const shortcuts = [
    [
      "training",
      t("البرامج التدريبية", "Training programmes"),
      t("دورات ودبلومات متخصصة", "Courses and diplomas"),
    ],
    [
      "learning",
      t("التعليم الإلكتروني", "E-learning"),
      t("تعلّم من أي مكان", "Study from anywhere"),
    ],
    [
      "services",
      t("الخدمات المؤسسية", "Institutional services"),
      t("حلول للشركات والمنظمات", "Solutions for organisations"),
    ],
    [
      "partners",
      t("الشراكات والتعاون", "Partnerships"),
      t("فرص التعاون المشترك", "Work with us"),
    ],
  ];
  return (
    <div className="quick wrap" id="explore">
      {shortcuts.map(([key, title, sub], i) => (
        <a key={key} href={url(key)}>
          <svg
            viewBox="0 0 56 56"
            className="lineicon"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="30" cy="28" r="22" stroke="none" fill="#fff2be" />
            {drawings[i]}
          </svg>
          <span>
            {title}
            <small>{sub}</small>
          </span>
          <ArrowUpLeft size={18} />
        </a>
      ))}
    </div>
  );
}
function Welcome() {
  const { t, titles, url } = useSite();
  const [chosen, set] = useState(0);
  const goals = [
    [
      t("تطوير مهاراتي", "Build my skills"),
      t(
        "اكتشف برامج الحاسوب واللغة والمحاسبة، واختر بين التعلّم الحضوري وعن بُعد.",
        "Explore courses in computing, English and accounting, in person or online.",
      ),
      "training",
      "hero",
    ],
    [
      t("تدريب فريقي", "Train my team"),
      t(
        "حدّد المهارة التي يحتاجها فريقك وشاركنا المهام التي تريد أن يتدرّب عليها.",
        "Identify a skill gap and tell us which tasks your team needs to practise.",
      ),
      "services/capacity",
      "strategy",
    ],
    [
      t("تجهيز فعالية", "Plan an event"),
      t(
        "قارن بين ترتيب القاعات وحدّد احتياجك من أجهزة العرض والصوت والمقاعد.",
        "Compare room layouts and plan your projection, sound and seating requirements.",
      ),
      "services/venues",
      "board",
    ],
  ];
  const [, , path, img] = goals[chosen];
  return (
    <Section>
      <div className="split welcome">
        <div className="campus-frame">
          <img src={photo(img)} alt="" loading="lazy" key={img} />
          <div>
            <MapPin size={18} />
            {t("عدن، اليمن", "Aden, Yemen")}
          </div>
        </div>
        <div>
          <div className="eyebrow">{titles.about}</div>
          <h2>
            {t("من عدن، نبدأ بالإنسان", "From Aden, with people at the heart")}
          </h2>
          <p>
            {t(
              "في البريقة بعدن، تجمع أكاديمية فيوتشر ليدرز بين التأهيل المهني وتطوير المؤسسات. نعمل مع المتدرّبين والشركات والمنظمات لربط ما يتعلّمونه بما يحتاجونه في العمل.",
              "Based in Al Buraiqah, Aden, Future Leaders Academy brings vocational and organisational development together. We work with learners, businesses and NGOs to connect learning with real tasks.",
            )}
          </p>
          <TextLink path="about">
            {t("تعرّف على الأكاديمية", "About the Academy")}
          </TextLink>
          <div
            className="goals"
            role="group"
            aria-label={t("هدفك من الزيارة", "Your goal")}
          >
            {goals.map(([label], i) => (
              <button
                key={label}
                aria-pressed={i === chosen}
                onClick={() => set(i)}
              >
                {label}
                <ChevronDown size={15} />
              </button>
            ))}
          </div>
          <a className="goal-link" href={url(path)} aria-live="polite">
            {goals[chosen][1]}
            <ArrowUpLeft size={19} />
          </a>
        </div>
      </div>
    </Section>
  );
}
export function Home() {
  const { t, titles, data, url } = useSite();
  return (
    <>
      <Hero />
      <Quick />
      <Welcome />
      <Section
        tint
        label={titles.training}
        title={t("برامج مختارة", "Featured programmes")}
        more="training"
      >
        <CardList entries={data.courses.slice(0, 3)} />
      </Section>
      <section className="remote dark">
        <div className="wrap split">
          <div>
            <div className="eyebrow">{titles.learning}</div>
            <h2>
              {t("فصلك الدراسي أينما كنت", "Your classroom, wherever you are")}
            </h2>
            <p>
              {t(
                "تدرّب على الإنجليزية في 12 جلسة فردية مباشرة شهريًا، أو تعلّم المحاسبة عبر زوم في أوقات مرنة.",
                "Practise English in 12 live one-to-one sessions a month, or study accounting on Zoom at flexible times.",
              )}
            </p>
            <Button path="learning">
              {t("استكشف التعليم الإلكتروني", "Explore e-learning")}
            </Button>
          </div>
          <div className="remote-photo">
            <img src={photo("online")} alt="" loading="lazy" />
            <a href={url("training/english")}>
              <Headphones />
              {t("إنجليزي فردي", "Private English")}
              <ArrowUpLeft size={17} />
            </a>
            <a href={url("training/accounts")}>
              <MonitorPlay />
              {t("دبلوم المحاسبة", "Accounting diploma")}
              <ArrowUpLeft size={17} />
            </a>
          </div>
        </div>
      </section>
      <Section
        label={t("مجالات عملنا", "What we do")}
        title={titles.services}
        more="services"
      >
        <ServiceList />
      </Section>
      <Impact />
      <Section>
        <div className="duo">
          {["experts", "partners"].map((k, i) => (
            <a href={url(k)} key={k}>
              <img
                loading="lazy"
                src={photo(i ? "partner" : "speaking")}
                alt=""
              />
              <h3>
                {titles[k]}
                <ArrowUpLeft />
              </h3>
            </a>
          ))}
        </div>
      </Section>
      <Section
        tint
        label={t("المركز الإعلامي", "Media centre")}
        title={titles.news}
        more="news"
      >
        <CardList entries={data.articles.slice(0, 3)} />
      </Section>
      <Section>
        <div className="student-access">
          <div>
            <div className="eyebrow">
              {t("دليل المتدرّب", "Learner resources")}
            </div>
            <h2>{titles.students}</h2>
            <p>
              {t(
                "اختر برنامجك، وتعرّف إلى خطوات الالتحاق وكيفية طلب إفادة حضور بعد انتهاء التدريب.",
                "Find a course, check the enrolment steps and learn how to request a letter of attendance.",
              )}
            </p>
            <TextLink path="students">
              {t("استعرض دليل المتدرّب", "Open the learner guide")}
            </TextLink>
          </div>
          <div>
            {[
              [
                "request/training",
                t("التسجيل في برنامج", "Register for a course"),
              ],
              [
                "students#follow",
                t("متابعة طلب تجريبي", "Track a demo request"),
              ],
              [
                "students#form",
                t("طلب إفادة أو شهادة", "Request a letter or certificate"),
              ],
            ].map(([link, name]) => (
              <a key={link} href={url(link)}>
                {name}
                <ArrowUpLeft size={20} />
              </a>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
