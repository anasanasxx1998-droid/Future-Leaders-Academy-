"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpLeft,
  Globe2,
  ChevronDown,
  Menu,
  X,
  ArrowUp,
} from "lucide-react";
import { basePath, language, photo } from "./shared";
import { Context, useSite, Button, ContactInfo } from "./ui";
import { Pages } from "./Pages";
import { Home } from "./Home";
import { Find } from "./Find";
import { Orbit } from "./Orbit";

function Logo() {
  const { url, brand, id, t } = useSite();
  const online = id === "learning";
  const label = online
    ? t(
        "أكاديمية فيوتشر ليدرز، منصة التعليم والتدريب الإلكتروني",
        "Future Leaders Academy e-learning platform",
      )
    : brand;
  return (
    <a
      className={"logo" + (online ? " logo-online" : "")}
      href={url()}
      aria-label={label}
    >
      <img
        src={photo(online ? "learning-logo" : "academy-logo")}
        alt={label}
        width="134"
        height={online ? 105 : 90}
      />
    </a>
  );
}
function Header() {
  const { url, t, titles, id, en, data } = useSite();
  const [menu, choose] = useState("");
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const dismiss = () => {
    choose("");
    setMobile(false);
  };
  useEffect(() => {
    const outside = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) dismiss();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    const scroll = () => {
      ref.current?.classList.toggle("solid", window.scrollY > 32);
    };
    scroll();
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  const menus: Record<string, string[]> = {
    about: ["about", "experts", "partners", "students"],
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
  const photos: Record<string, string> = {
    about: "aden",
    training: "class",
    services: "meeting",
    projects: "sewing",
    news: "laptop",
  };
  const labels: Record<string, string> = {
    ...titles,
    training: t("البرامج", "Programmes"),
    projects: t("المشاريع", "Projects"),
    services: t("خدماتنا", "Services"),
    news: t("الأخبار", "News"),
    contact: t("تواصل معنا", "Contact"),
  };
  return (
    <header
      className={[
        "site-nav",
        !id ? "on-home" : "",
        mobile || menu ? "expanded" : "",
      ].join(" ")}
      ref={ref}
    >
      <div className="wrap bar">
        <Logo />
        <nav
          id="primary"
          aria-label={t("التنقل الرئيسي", "Main menu")}
          className={mobile ? "shown" : ""}
        >
          {[
            "",
            "about",
            "training",
            "services",
            "projects",
            "news",
            "contact",
          ].map((k) => {
            const active =
              id.split("/")[0] === k ||
              (k === "about" && /^(experts|partners)/.test(id)) ||
              (k === "training" && ["learning", "students"].includes(id)) ||
              (k === "services" && /^(equipment|venues)\//.test(id));
            return menus[k] ? (
              <div className={"navitem " + (active ? "active" : "")} key={k}>
                <button
                  aria-expanded={menu === k}
                  onClick={() => choose(menu === k ? "" : k)}
                >
                  {labels[k]}
                  <ChevronDown size={13} />
                </button>
                {menu === k && (
                  <div className="mega">
                    <a href={url(k)} className="mega-picture">
                      <img src={photo(photos[k])} alt="" />
                      <span>
                        {titles[k]}
                        <ArrowUpLeft />
                      </span>
                    </a>
                    <div>
                      {menus[k].map((sub) => (
                        <a href={url(sub)} key={sub}>
                          {titles[sub]}
                          <ArrowUpLeft size={17} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={k}
                className={active ? "active" : ""}
                href={url(k)}
                aria-current={id === k ? "page" : undefined}
              >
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
          <button
            className="mobile-only"
            aria-label={t("القائمة", "Menu")}
            aria-controls="primary"
            aria-expanded={mobile}
            onClick={() => {
              setMobile(!mobile);
              choose("");
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
          <Find dismissMenus={dismiss} />
          <a
            className="language"
            aria-label={en ? "العربية" : "English"}
            href={basePath + (en ? "/" : "/en/") + (id ? id + "/" : "")}
            onClick={(e) => {
              e.currentTarget.hash = location.hash;
            }}
          >
            <Globe2 size={18} />
            {en ? "AR" : "EN"}
          </a>
          <a className="request button" href={url("request")}>
            {t("اطلب خدمة", "Request service")}
            <ArrowUpLeft size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}
function Footer() {
  const { t, url, titles, id } = useSite();
  return (
    <>
      {id !== "request" && (
        <div className="finalcta">
          <div className="wrap">
            <Orbit />
            <div>
              <div className="eyebrow">
                {t("للشركات والمنظمات", "For businesses and NGOs")}
              </div>
              <h2>{t("ما الذي يحتاجه فريقك؟", "What does your team need?")}</h2>
              <p>
                {t(
                  "شاركنا هدفك وعدد المشاركين ومكان التنفيذ لنحدّد معك التجهيزات والتدريب المناسب.",
                  "Tell us your goals, group size and location so we can plan the right training and equipment.",
                )}
              </p>
            </div>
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
                  "أكاديمية فيوتشر ليدرز للتدريب والتأهيل والاستشارات في البريقة، عدن، اليمن.",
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
            <a className="admin-preview" href={url("admin")}>
              {t("معاينة لوحة الإدارة", "Admin demo")}
              <ArrowUpLeft size={15} />
            </a>
            <small dir="ltr">
              Designed & Developed by <b>Aden Web Design.</b>
            </small>
            <a
              className="top-link"
              href="#start"
              aria-label={t("إلى الأعلى", "Back to top")}
            >
              <ArrowUp size={18} />
            </a>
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
      <div id="start" />
      <a className="skip" href="#content">
        {en ? "Skip to content" : "انتقل إلى المحتوى"}
      </a>
      <Header />
      <main id="content">{id ? <Pages /> : <Home />}</main>
      <Footer />
    </Context.Provider>
  );
}
