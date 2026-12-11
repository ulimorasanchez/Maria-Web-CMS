import { read } from "@/lib/content";
import { Daisy } from "@/components/ui";
import Tabs from "@/components/Tabs";
export default function Portfolio() {
  const p = read("portfolio");
  return (<>
    <div className="hero" style={{ paddingBottom: 64 }}>
      <Daisy style={{ right: "10%", top: 40 }} />
      <p className="sub">{p.greeting}</p><h1>{p.headline}</h1><p>{p.intro}</p>
    </div>
    <Tabs categories={p.categories || []} />
  </>);
}
