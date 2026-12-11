"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const nav = [["/", "About"], ["/portfolio", "Portfolio"], ["/contact", "Contact"]];
export default function Header({ brand }: { brand: string }) {
  const p = usePathname();
  return (<header><Link className="brand" href="/">{brand}</Link>
    <nav aria-label="Main">{nav.map(([h, l]) => <Link key={h} href={h} className={p === h ? "on" : ""} aria-current={p === h ? "page" : undefined}>{l}</Link>)}</nav></header>);
}
