import "./globals.css";
import Header from "@/components/Header";
import { DaisyDefs } from "@/components/ui";
import { read } from "@/lib/content";
export function generateMetadata() { return { title: read("site").title }; }
const hex = (v: any, d: string) => (/^#[0-9a-f]{3,8}$/i.test(v || "") ? v : d);
const num = (v: any, d: number, lo: number, hi: number) => (typeof v === "number" && v >= lo && v <= hi ? v : d);
const font = (v: any, d: string) => String(v || d).replace(/[^\w ]/g, "");
const fam = (n: string) => n.replace(/ /g, "+");
export default function Layout({ children }: { children: React.ReactNode }) {
  const s = read("site"), t = s.theme || {};
  const hf = font(t.headingFont, "Chicle"), bf = font(t.bodyFont, "Poppins");
  const css = `html:root{--cream:${hex(t.background, "#fbf1ea")};--peach:${hex(t.peach, "#f6c7b0")};--sage:${hex(t.sage, "#a6c4b0")};--mustard:${hex(t.mustard, "#d49a1f")};--teal:${hex(t.teal, "#2f7f78")};--ink:${hex(t.ink, "#4a3a36")};--card:${hex(t.card, "#fff9f5")};--onmustard:${hex(t.onmustard, "#3a2a10")};--font-head:"${hf}","Comic Sans MS",cursive;--font-body:"${bf}",system-ui,sans-serif;--body-size:${num(t.bodySize, 16, 12, 24)}px;--h-scale:${num(t.headingScale, 1, 0.6, 1.6)};${t.bgImage ? `--bg-image:url("${t.bgImage}");` : ""}}`;
  return (<html lang="en" data-theme={t.followDark === false ? "light" : undefined} data-shapes={t.showShapes === false ? "off" : undefined} data-bg={t.bgImage ? "on" : undefined}><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href={`https://fonts.googleapis.com/css2?family=${fam(hf)}&family=${fam(bf)}:wght@400;500;600&display=swap`} rel="stylesheet" />
    <style dangerouslySetInnerHTML={{ __html: css }} />
  </head><body>
    <DaisyDefs flower={t.flower} />
    {s.announcement && <div className="top">{s.announcement}</div>}
    <Header brand={s.brand} logo={t.logo} logoHeight={t.logoHeight} />
    <main>{children}</main>
    <footer>{s.footer}</footer>
  </body></html>);
}
