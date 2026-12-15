"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const nav = [["/", "About"], ["/portfolio", "Portfolio"], ["/contact", "Contact"]];
export default function Header({ brand, logo, logoHeight }: { brand: string; logo?: string; logoHeight?: number }) {
  const p = usePathname();
  return (<header>
    <Link className="brand" href="/" aria-label={brand}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {logo ? <img src={logo} alt={brand} style={{ height: logoHeight || 48, width: "auto", display: "block" }} /> : brand}
    </Link>
    <nav aria-label="Main">{nav.map(([h, l]) => <Link key={h} href={h} className={p === h ? "on" : ""} aria-current={p === h ? "page" : undefined}>{l}</Link>)}</nav></header>);
}
