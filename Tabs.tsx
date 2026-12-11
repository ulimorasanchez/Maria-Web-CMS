"use client";
import { useState } from "react";
import { Img } from "./ui";
const shape: any = { tall: "r", square: "", wide: "w" };
export default function Tabs({ categories }: { categories: any[] }) {
  const [on, setOn] = useState(0);
  return (<section className="pad" style={{ paddingTop: 8 }}>
    <div className="tabs" role="tablist" aria-label="Portfolio categories">
      {categories.map((c, i) => <button key={i} role="tab" aria-selected={on === i} onClick={() => setOn(i)}>{c.name}</button>)}
    </div>
    {categories.map((c, i) => (
      <div key={i} className={"panel" + (on === i ? " show" : "")} role="tabpanel">
        <p>{c.intro}</p>
        <div className="grid" style={c.layout === "wide" ? { gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" } : undefined}>
          {(c.items || []).map((it: any, j: number) => {
            const pic = <Img src={it.image} alt={it.title} cls={shape[c.layout] || ""} label="Image coming soon" />;
            return (<div key={j}>{it.link ? <a href={it.link} target="_blank" rel="noreferrer">{pic}</a> : pic}
              <p className="cap"><b>{it.title}</b>{it.description}</p></div>);
          })}
        </div>
      </div>
    ))}
  </section>);
}
