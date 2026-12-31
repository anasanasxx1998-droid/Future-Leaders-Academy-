import { useState, useRef, useEffect } from "react";
import { Search, X, ArrowUpLeft, SearchX } from "lucide-react";
import { useSite, searchKey } from "./ui";
import { language } from "./shared";

export function Find({ dismissMenus }: { dismissMenus: () => void }) {
  const { en, t, url, titles, data } = useSite();
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, edit] = useState("");
  const [visible, set] = useState(false);
  const show = () => {
    dismissMenus();
    set(true);
    ref.current?.showModal();
    input.current?.focus();
  };
  useEffect(() => {
    if (ref.current) ref.current.dataset.ready = "true";
    const toggle = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (ref.current?.open) ref.current.close();
        else show();
      }
    };
    document.addEventListener("keydown", toggle);
    return () => document.removeEventListener("keydown", toggle);
  });
  const close = t("إغلاق البحث", "Close search");
  const label = t("البحث في الموقع", "Search the site");
  function results() {
    const terms = searchKey(query).split(" ");
    const other = language(!en, "").titles;
    const links = terms[0]
      ? Object.keys(titles)
          .map((key) => {
            const entry = data.all.find((x) => x.id === key);
            const title = searchKey(titles[key] + " " + other[key]);
            const details = entry
              ? searchKey(
                  [entry.intro, entry.category, entry.kind, ...entry.items]
                    .filter(Boolean)
                    .join(" "),
                )
              : "";
            const score = terms.reduce(
              (n, s) =>
                n +
                (title.includes(s) ? 3 : details.includes(s) ? 1 : -Infinity),
              0,
            );
            return { key, score };
          })
          .filter((x) => x.score > 0)
          .sort((a, b) => b.score - a.score)
          .map((x) => x.key)
      : [
          "training",
          "learning",
          "training/excel",
          "services/venues",
          "students",
          "contact",
        ];
    return (
      <div className="found">
        <div className="find-status" role="status">
          {terms[0]
            ? t("نتائج البحث", "Search results") + " (" + links.length + ")"
            : t("روابط سريعة", "Quick links")}
        </div>
        <div className="find-links">
          {links.length ? (
            links.map((key) => {
              const group = key.split("/")[0];
              return (
                <a
                  key={key}
                  href={url(key)}
                  onClick={() => ref.current?.close()}
                >
                  <span>
                    {titles[key]}
                    {key.includes("/") && (
                      <small>
                        {titles[group] || titles["services/" + group]}
                      </small>
                    )}
                  </span>
                  <ArrowUpLeft size={18} />
                </a>
              );
            })
          ) : (
            <div className="find-empty">
              <SearchX size={32} />
              {t(
                "جرّب كلمة أقصر أو ابحث باسم البرنامج.",
                "Try a shorter keyword or the name of a programme.",
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
  return (
    <>
      <button
        className="open-find"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={show}
      >
        <Search size={21} />
      </button>
      <dialog
        ref={ref}
        className="site-find"
        aria-label={label}
        onClose={() => {
          edit("");
          set(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            ref.current?.close();
            return;
          }
          if (
            e.key === "Enter" &&
            e.target === input.current &&
            !e.nativeEvent.isComposing
          )
            ref.current?.querySelector("a")?.click();
        }}
      >
        <div className="find-query">
          <Search size={24} />
          <input
            ref={input}
            type="search"
            aria-label={label}
            value={query}
            placeholder={t(
              "ابحث عن برنامج أو خدمة أو مقال…",
              "Search courses, services and articles…",
            )}
            onChange={(e) => {
              edit(e.target.value);
              ref.current?.querySelector(".find-links")?.scrollTo(0, 0);
            }}
          />
          <button aria-label={close} onClick={() => ref.current?.close()}>
            <X size={20} />
          </button>
        </div>
        {visible && results()}
      </dialog>
    </>
  );
}
