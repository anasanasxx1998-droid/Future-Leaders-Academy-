import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/readex-pro";
import "@fontsource-variable/noto-sans-arabic";
import "../styles.css";
import "../catalog.css";
import "../forms.css";
import "../pages.css";
import "../home.css";
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ path?: string[] }>;
}) {
  const en = (await params).path?.[0] === "en";
  return (
    <html lang={en ? "en" : "ar"} dir={en ? "ltr" : "rtl"}>
      <body>{children}</body>
    </html>
  );
}
