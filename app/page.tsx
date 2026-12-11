import Link from "next/link";
import { read } from "@/lib/content";
import { Daisy, Img } from "@/components/ui";
export default function About() {
  const a = read("site").about;
  return (<>
    <div className="hero">
      <Daisy style={{ left: "12%", top: 30 }} /><Daisy style={{ right: "14%", top: 60, width: 90, height: 90 }} />
      <p className="sub">{a.greeting}</p><h1 style={{ whiteSpace: "pre-line" }}>{a.headline}</h1>
      <p>{a.intro}</p><Link className="btn" href="/portfolio">{a.heroButton}</Link>
    </div>
    <section className="pad"><div className="split">
      <Img src={a.photo} alt="Portrait" label="Add your photo here" />
      <div><p className="sub">{a.storyLabel}</p><h2>{a.storyTitle}</h2>
        {(a.story || "").split(/\n\s*\n/).map((t: string, i: number) => <p key={i}>{t}</p>)}
        {a.resumeUrl && <a className="btn" href={a.resumeUrl} target="_blank" rel="noreferrer">View my resume</a>}
      </div></div></section>
    <div className="band"><div className="split" style={{ gridTemplateColumns: "1fr" }}>
      <h2 style={{ textAlign: "center" }}>{a.knownTitle}</h2>
      <ul className="chips" style={{ justifyContent: "center" }}>{(a.known || []).map((k: string) => <li key={k}>{k}</li>)}</ul>
      <p style={{ textAlign: "center", maxWidth: "56ch", margin: "0 auto" }}>{a.knownText}</p>
    </div></div>
    <section className="pad"><div className="split">
      <div><h2>{a.workTitle}</h2><p>{a.workText}</p><Link className="btn alt" href="/contact">{a.workButton}</Link></div>
      <Img src={a.photo2} alt="" cls="r" label="Add a second photo here" />
    </div></section>
  </>);
}
