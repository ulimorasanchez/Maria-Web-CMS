import { read } from "@/lib/content";
import { Daisy } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
export default function Contact() {
  const c = read("site").contact;
  return (<>
    <div className="hero" style={{ paddingBottom: 64 }}>
      <Daisy style={{ left: "10%", top: 50, width: 80, height: 80 }} />
      <p className="sub">{c.greeting}</p><h1>{c.headline}</h1><p>{c.intro}</p>
    </div>
    <section className="pad" style={{ paddingTop: 8 }}>
      <ContactForm email={c.email} links={[["Instagram", c.instagram], ["TikTok", c.tiktok], ["YouTube", c.youtube]]} />
    </section>
  </>);
}
