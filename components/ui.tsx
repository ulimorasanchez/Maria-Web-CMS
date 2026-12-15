import type { CSSProperties } from "react";
export function DaisyDefs({ flower }: { flower?: string }) {
  return (<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true"><symbol id="d" viewBox="-50 -50 100 100">
    {flower ? <image href={flower} x="-50" y="-50" width="100" height="100" preserveAspectRatio="xMidYMid meet" /> : (<>
      <g fill="#fff" stroke="#e8b89c" strokeWidth="2">{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <ellipse key={r} rx="9" ry="22" cy="-24" transform={`rotate(${r})`} />)}</g>
      <circle r="11" fill="#d49a1f" /></>)}
  </symbol></svg>);
}
export function Daisy({ style }: { style: CSSProperties }) {
  return <svg className="daisy" style={{ position: "absolute", ...style }}><use href="#d" /></svg>;
}
export function Img({ src, alt, cls = "", label }: { src?: string; alt?: string; cls?: string; label: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (src) return <img className={`pic ${cls}`.trim()} src={src} alt={alt || ""} />;
  return <div className={`ph ${cls}`.trim()} role="img" aria-label={label}>{label}</div>;
}
