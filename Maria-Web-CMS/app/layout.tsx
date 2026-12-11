import "./globals.css";
import Header from "@/components/Header";
import { DaisyDefs } from "@/components/ui";
import { read } from "@/lib/content";
export function generateMetadata() { return { title: read("site").title }; }
export default function Layout({ children }: { children: React.ReactNode }) {
  const s = read("site");
  return (<html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href="https://fonts.googleapis.com/css2?family=Chicle&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />
  </head><body>
    <DaisyDefs />
    {s.announcement && <div className="top">{s.announcement}</div>}
    <Header brand={s.brand} />
    <main>{children}</main>
    <footer>{s.footer}</footer>
  </body></html>);
}
