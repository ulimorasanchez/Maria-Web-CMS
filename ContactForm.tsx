"use client";
import { useState } from "react";
export default function ContactForm({ email, links }: { email: string; links: string[][] }) {
  const [v, setV] = useState({ n: "", e: "", m: "" });
  const [note, setNote] = useState("");
  const set = (k: string) => (x: any) => setV({ ...v, [k]: x.target.value });
  function send() {
    const n = v.n.trim(), e = v.e.trim(), m = v.m.trim();
    if (!n || !e || !m) { setNote("Please fill in your name, email and message."); return; }
    location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Project inquiry from " + n) + "&body=" + encodeURIComponent(m + "\n\n" + n + " (" + e + ")");
    setNote("Your email app should open with your message ready to send.");
  }
  return (<div className="contact">
    <label>Your name<input value={v.n} onChange={set("n")} autoComplete="name" /></label>
    <label>Your email<input type="email" value={v.e} onChange={set("e")} autoComplete="email" /></label>
    <label>What do you need?<textarea rows={5} value={v.m} onChange={set("m")} /></label>
    <button className="btn" type="button" onClick={send}>Send message</button>
    <p role="status" style={{ margin: 0, fontSize: 14 }}>{note}</p>
    <div className="links">{links.filter((l) => l[1]).map(([l, h]) => <a key={l} className="btn alt" href={h} target="_blank" rel="noreferrer">{l}</a>)}</div>
  </div>);
}
