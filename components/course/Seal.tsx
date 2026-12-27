// The seal on the certificate: a notched gold disc with a ring of text and a check mark. Flat,
// like a printed stamp. `dim` draws it as an empty outline for the locked preview.

export default function Seal({ size = 132, dim = false }: { size?: number; dim?: boolean }) {
  const notches = 28;
  const points = Array.from({ length: notches * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 68 : 61;
    const a = (Math.PI * i) / notches - Math.PI / 2;
    return `${(70 + r * Math.cos(a)).toFixed(2)},${(70 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  const id = dim ? "seal-dim" : "seal";
  const ink = dim ? "currentColor" : "#17181c";

  return (
    <svg viewBox="0 0 140 140" width={size} height={size} aria-hidden className="max-w-full">
      <defs>
        <path id={`${id}-ring`} d="M70,70 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
      </defs>
      <polygon points={points} fill={dim ? "none" : "#f0ab18"} stroke={ink} strokeWidth={dim ? 2 : 0} />
      <text fontSize="11" fontWeight="750" fill={ink} textLength="262" lengthAdjust="spacing">
        <textPath href={`#${id}-ring`}>ALZARA · LEARN HOW AI WORKS · </textPath>
      </text>
      <circle cx="70" cy="70" r="31" fill={dim ? "none" : ink} stroke={ink} strokeWidth="2" />
      <path d="M55 71 L66 82 L86 58" fill="none" stroke={dim ? ink : "#f0ab18"} strokeWidth="8" />
    </svg>
  );
}
