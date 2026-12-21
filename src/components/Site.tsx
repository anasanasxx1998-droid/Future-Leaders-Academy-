"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpLeft,
  Globe2,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  ArrowDown,
  GraduationCap,
  Building2,
  MonitorPlay,
  Handshake,
  BookOpen,
  Mouse,
  BriefcaseBusiness,
  Newspaper,
} from "lucide-react";

import { basePath, language, photo, number } from "./shared";
import {
  Context,
  useSite,
  Button,
  TextLink,
  Section,
  CardList,
  Impact,
  ServiceList,
  Intro,
  ContactInfo,
} from "./ui";
import { Pages } from "./Pages";

function Logo() {
  const { url, brand, en } = useSite();
  return (
    <a className="logo" href={url()}>
      <img src={basePath + "/mark.svg"} alt="" width="82" height="50" />
      <span>
        {brand}
        <small dir="ltr">{en ? "مكان وإنسان" : "FUTURE LEADERS ACADEMY"}</small>
      </span>
    </a>
  );
}
function Header() {
  const { url, t, titles, id, en, data } = useSite();
  const [menu, setMenu] = useState("");
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (
        !ref.current?.contains(e.target as Node) ||
        (e as KeyboardEvent).key === "Escape"
      ) {
        setMenu("");
        setMobile(false);
      }
    }
    document.addEventListener("pointerdown", close);
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close(e);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  const menus: Record<string, string[]> = {
    about: ["about", "experts", "partners"],
    training: [
      "training",
      "learning",
      "students",
      ...data.courses.slice(0, 3).map((x) => x.id),
    ],
    services: ["services", ...data.services.map((x) => x.id)],
    projects: ["projects", data.project.id, "partners"],
    news: ["news", ...data.articles.map((x) => x.id)],
  };
  const labels: Record<string, string> = {
    ...titles,
    training: t("البرامج والتدريب", "Programmes"),
    projects: t("المشاريع", "Projects"),
    services: t("خدماتنا", "Services"),
    news: t("الأخبار", "News"),
    contact: t("تواصل معنا", "Contact"),
  };
  const icons = [
    BookOpen,
    GraduationCap,
    BriefcaseBusiness,
    Building2,
    Newspaper,
  ];
  return (
    <header ref={ref}>
      <div className="wrap bar">
        <Logo />
        <nav className={mobile ? "shown" : ""}>
          {[
            "",
            "about",
            "training",
            "services",
            "projects",
            "news",
            "contact",
          ].map((k, i) => {
            const active =
              id.split("/")[0] === k ||
              (["about", "training"].includes(k) && !!menus[k]?.includes(id)) ||
              (k === "services" && /^(equipment|venues)\//.test(id));
            const Icon = icons[i - 1];
            return menus[k] ? (
              <div key={k} className={"navitem " + (active ? "active" : "")}>
                <button
                  aria-expanded={menu === k}
                  onClick={() => setMenu(menu === k ? "" : k)}
                >
                  {labels[k]}
                  <ChevronDown size={14} />
                </button>
                {menu === k && (
                  <div className="mega">
                    <div>
                      <Icon size={36} />
                      <h3>{titles[k]}</h3>
                      <TextLink path={k}>
                        {t("استكشف القسم", "Explore section")}
                      </TextLink>
                    </div>
                    <div>
                      {menus[k].map((sub) => (
                        <a key={sub} href={url(sub)}>
                          {titles[sub]}
                          <ArrowUpLeft size={17} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a key={k} className={active ? "active" : ""} href={url(k)}>
                {labels[k]}
              </a>
            );
          })}
          <a className="mobile-only" href={url("learning")}>
            {titles.learning}
          </a>
          <a className="mobile-only" href={url("request")}>
            {titles.request}
          </a>
        </nav>
        <div className="tools">
          <a
            className="language"
            href={basePath + (en ? "/" : "/en/") + (id ? id + "/" : "")}
          >
            <Globe2 size={18} />
            {en ? "AR" : "EN"}
          </a>
          <a className="request" href={url("request")}>
            {t("طلب خدمة", "Request service")}
            <ArrowUpLeft size={18} />
          </a>
          <button
            className="mobile-only"
            aria-label={t("القائمة", "Menu")}
            aria-expanded={mobile}
            onClick={() => {
              setMobile(!mobile);
              setMenu("");
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Hero() {
  const { t, en } = useSite();
  const [index, select] = useState(0);
  const touch = useRef(0);
  const slides = [
    {
      img: "hero",
      topic: t("مكان وإنسان", "People and place"),
      first: t("نبني القدرات،", "Building skills."),
      next: t("ونصنع", "Creating"),
      gold: t("فرص المستقبل", "opportunities"),
      desc: t(
        "أكاديمية فيوتشر ليدرز للتدريب والاستشارات والخدمات اللوجستية، نُمكّن الأفراد ونطوّر المؤسسات ونُسهم في تنمية المجتمعات.",
        "Future Leaders Academy offers training, consulting and logistics to develop people, strengthen institutions and support communities.",
      ),
      cta: t("استكشف برامجنا", "Explore programmes"),
      path: "training",
    },
    {
      img: "team",
      topic: t("بناء القدرات", "Capacity building"),
      first: t("نطوّر الفرق،", "Stronger teams."),
      next: t("ونعزّز", "Lasting"),
      gold: t("أداء المؤسسات", "impact"),
      desc: t(
        "برامج تدريبية مصممة حول احتياجات فرق العمل، من تحديد فجوات المهارات إلى قياس أثر التدريب.",
        "From skills assessments to measuring outcomes, build a programme around the needs of your team.",
      ),
      cta: t("برامج المؤسسات", "Explore team training"),
      path: "services/capacity",
    },
    {
      img: "solar",
      topic: t("التمكين الاقتصادي", "Economic empowerment"),
      first: t("نتعلّم بالممارسة،", "Learn by doing."),
      next: t("ونفتح", "Unlock"),
      gold: t("آفاق العمل", "new careers"),
      desc: t(
        "تدريب مهني يربط المهارات الحرفية باحتياجات السوق المحلية ويمنح المتدربين فرصًا لتطوير سبل العيش.",
        "Vocational training connects practical skills with local demand and helps people build their livelihoods.",
      ),
      cta: t("استكشف مشاريعنا", "Explore projects"),
      path: "projects",
    },
  ];
  const s = slides[index];
  const change = (n: number) => select((index + n + 3) % 3);
  return (
    <section
      className="hero"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(diff) > 60) change(diff > 0 ? 1 : -1);
      }}
    >
      <div className="scenery">
        <img
          key={s.img}
          className={"slide " + s.img + "-img"}
          fetchPriority="high"
          src={photo(s.img)}
          alt=""
        />
      </div>
      <div className="wrap hero-in">
        <div className="herocopy" aria-live="polite" key={s.img}>
          <div className="eyebrow">{s.topic}</div>
          <h1>
            {s.first}
            <br />
            {s.next} <em>{s.gold}</em>
          </h1>
          <p>{s.desc}</p>
          <div className="buttons">
            <Button path={s.path}>{s.cta}</Button>
            <Button secondary path="request">
              <Building2 size={20} />
              {t("اطلب خدمة مؤسسية", "Business enquiry")}
            </Button>
          </div>
        </div>
        <div className="sliderbar">
          <a className="scrollhint" href="#explore">
            <Mouse size={22} strokeWidth={1.4} />
            {t("مرّر للاستكشاف", "Scroll to explore")}
            <ArrowDown size={14} />
          </a>
          <div className="controls" dir="ltr">
            {[-1, 1].map((n) => (
              <button
                key={n}
                onClick={() => change(n)}
                aria-label={
                  n === 1 ? t("التالي", "Next") : t("السابق", "Previous")
                }
              >
                {n === 1 ? <ChevronRight /> : <ChevronLeft />}
              </button>
            ))}
            <b>{number(index + 1)}</b>
            <div className="track">
              {slides.map((x, i) => (
                <button
                  key={x.img}
                  aria-label={x.topic}
                  aria-current={index === i}
                  onClick={() => select(i)}
                />
              ))}
            </div>
            <span>03</span>
          </div>
        </div>
      </div>
    </section>
  );
}
function Quick() {
  const { t, url } = useSite();
  const shortcuts = [
    [
      GraduationCap,
      t("البرامج التدريبية", "Training programmes"),
      t("دورات ودبلومات متخصصة", "Courses and diplomas"),
      "training",
    ],
    [
      MonitorPlay,
      t("التعليم الإلكتروني", "E-learning"),
      t("تعلّم من أي مكان", "Study from anywhere"),
      "learning",
    ],
    [
      Building2,
      t("الخدمات المؤسسية", "Institutional services"),
      t("حلول للمنظمات والشركات", "Solutions for organisations"),
      "services",
    ],
    [
      Handshake,
      t("الشراكات والتعاون", "Partnerships"),
      t("فرص للتعاون المشترك", "Work with us"),
      "partners",
    ],
  ] as const;
  return (
    <div className="quick" id="explore">
      <div className="wrap">
        {shortcuts.map(([Icon, label, sub, path]) => (
          <a href={url(path)} key={path}>
            <span className="lineicon">
              <Icon />
            </span>
            <span>
              {label}
              <small>{sub}</small>
            </span>
            <ArrowUpLeft size={18} />
          </a>
        ))}
      </div>
    </div>
  );
}
function Home() {
  const { t, titles, data, url } = useSite();
  return (
    <>
      <Hero />
      <Quick />
      <Section>
        <Intro
          img="class"
          label={titles.about}
          title={t("من عدن، نبدأ بالإنسان", "In Aden, we start with people")}
          body={t(
            "في البريقة بعدن، تجمع أكاديمية فيوتشر ليدرز بين التدريب والتأهيل المهني والاستشارات والخدمات اللوجستية. نعمل مع الأفراد والمؤسسات لتطوير المهارات وربط التعلّم بالعمل.",
            "Based in Al Buraiqah, Aden, Future Leaders Academy brings together training, vocational development, consulting and logistics to connect learning with work.",
          )}
        >
          <TextLink path="about">
            {t("تعرّف على الأكاديمية", "About the Academy")}
          </TextLink>
        </Intro>
      </Section>
      <Section
        tint
        label={titles.training}
        title={t("برامج مختارة", "Featured programmes")}
        more="training"
      >
        <CardList entries={data.courses.slice(0, 3)} />
      </Section>
      <section className="dark">
        <div className="wrap split feature">
          <img loading="lazy" src={photo("online")} alt="" />
          <div>
            <div className="eyebrow">{titles.learning}</div>
            <h2>
              {t("فصلك الدراسي أينما كنت", "Your classroom, wherever you are")}
            </h2>
            <p>
              {t(
                "تدرّب على المحادثة باللغة الإنجليزية في جلسات فردية أو تعلّم المحاسبة عن بُعد.",
                "Practise English in one-to-one sessions or study accounting remotely.",
              )}
            </p>
            <Button path="learning">
              {t("استكشف التعليم الإلكتروني", "Discover e-learning")}
            </Button>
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
    </>
  );
}
function Footer() {
  const { t, url, titles, id } = useSite();
  return (
    <>
      {id !== "request" && (
        <div className="finalcta">
          <div className="wrap">
            <h2>{t("لنبدأ تعاونًا جديدًا", "Let’s work together")}</h2>
            <Button path="request#quote">
              {t("اطلب عرض سعر", "Request a quote")}
            </Button>
          </div>
        </div>
      )}
      <footer>
        <div className="wrap">
          <div className="footgrid">
            <div>
              <Logo />
              <p>
                {t(
                  "للتدريب والتأهيل والاستشارات والخدمات اللوجستية في عدن، اليمن.",
                  "Training, professional development, consulting and logistics in Aden, Yemen.",
                )}
              </p>
            </div>
            {[
              ["about", "projects", "partners", "experts", "news"],
              [
                "training",
                "learning",
                "services",
                "services/centres",
                "students",
              ],
            ].map((links, i) => (
              <div key={i}>
                <h4>
                  {i
                    ? t("برامج وخدمات", "Programmes and services")
                    : t("الأكاديمية", "Academy")}
                </h4>
                {links.map((k) => (
                  <a href={url(k)} key={k}>
                    {titles[k]}
                  </a>
                ))}
              </div>
            ))}
            <div>
              <h4>
                <a href={url("contact")}>{titles.contact}</a>
              </h4>
              <ContactInfo />
            </div>
          </div>
          <div className="legal">
            <span>
              © {new Date().getFullYear()}{" "}
              {t(
                "فيوتشر ليدرز. جميع الحقوق محفوظة.",
                "Future Leaders Academy. All rights reserved.",
              )}
            </span>
            <a href={url("privacy")}>{titles.privacy}</a>
            <a href={url("terms")}>{titles.terms}</a>
            <small dir="ltr">
              Designed & Developed by <b>Aden Web Design.</b>
            </small>
          </div>
          <small className="credit">
            {t(
              "الصور توضيحية مولّدة رقميًا ولا توثّق أشخاص الأكاديمية أو مرافقها أو أنشطتها.",
              "Digitally generated images illustrate concepts and do not document Academy personnel, facilities or events.",
            )}
          </small>
        </div>
      </footer>
    </>
  );
}
export default function Site({ en, id }: { en: boolean; id: string }) {
  return (
    <Context.Provider value={language(en, id)}>
      <Header />
      <main>{id ? <Pages /> : <Home />}</main>
      <Footer />
    </Context.Provider>
  );
}
