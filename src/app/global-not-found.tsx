"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpLeft, Globe2 } from "lucide-react";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/readex-pro";
import "@fontsource-variable/noto-sans-arabic";
import "./styles.css";
import "./forms.css";
import { Orbit } from "@/components/Orbit";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function GlobalNotFound() {
  const [en, setEn] = useState(false);
  useEffect(() => {
    // A static host serves the same 404.html at every unknown address.
    const path = window.location.pathname.slice(base.length);
    setEn(path === "/en" || path.startsWith("/en/"));
  }, []);
  const home = base + (en ? "/en/" : "/");
  const title = en ? "Page not found" : "الصفحة غير موجودة";
  const brand = en ? "Future Leaders Academy" : "أكاديمية فيوتشر ليدرز";
  return (
    <html lang={en ? "en" : "ar"} dir={en ? "ltr" : "rtl"}>
      <head>
        <title>{`404 | ${title} | ${brand}`}</title>
        <link rel="icon" href={base + "/academy-icon.png"} />
      </head>
      <body className="recovery">
        <div className="wrap recovery-bar">
          <a href={home}>
            <img
              src={base + "/images/academy-logo.webp"}
              alt={brand}
              width="134"
              height="90"
            />
          </a>
          <button onClick={() => setEn(!en)} lang={en ? "ar" : "en"}>
            <Globe2 size={18} />
            {en ? "العربية" : "English"}
          </button>
        </div>
        <main className="wrap recovery-main">
          <div className="recovery-copy">
            <h1>{title}</h1>
            <p>
              {en
                ? "This link may have changed. Return to the homepage or go straight to one of these sections."
                : "قد يكون الرابط قد تغيّر. عُد إلى الصفحة الرئيسية أو انتقل مباشرةً إلى أحد الأقسام التالية."}
            </p>
            <a href={home} className="button">
              {en ? "Back to home" : "العودة إلى الرئيسية"}{" "}
              <ArrowLeft size={19} />
            </a>
            <div className="recovery-links">
              {[
                ["training", en ? "Training programmes" : "الدورات والبرامج"],
                [
                  "services",
                  en ? "Institutional services" : "الخدمات المؤسسية",
                ],
                ["contact", en ? "Contact us" : "تواصل معنا"],
              ].map(([slug, label]) => (
                <a key={slug} href={home + slug + "/"}>
                  {label}
                  <ArrowUpLeft size={18} />
                </a>
              ))}
            </div>
          </div>
          <div className="recovery-code" aria-hidden>
            <Orbit />
            <strong dir="ltr">404</strong>
          </div>
        </main>
      </body>
    </html>
  );
}
