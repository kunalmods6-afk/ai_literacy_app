// The fountain pen for the opening animation, as an SVG picture. It's loaded once as an image
// and drawn onto the scene canvas, so it goes through the same film camera pass (grade, bloom,
// grain) as everything else. The nib tip is at (0, 0) and the pen points straight up; in the
// image that point sits at PEN_TIP.

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="560" viewBox="-30 -260 60 280">
<defs>
<linearGradient id="l" x1="0" x2="1"><stop offset="0" stop-color="#061a3d"/><stop offset="0.12" stop-color="#0d3a85"/><stop offset="0.3" stop-color="#1f6fe0"/><stop offset="0.4" stop-color="#7db8ff"/><stop offset="0.44" stop-color="#e8f4ff"/><stop offset="0.48" stop-color="#5d9ef5"/><stop offset="0.7" stop-color="#1452b8"/><stop offset="0.9" stop-color="#082a66"/><stop offset="1" stop-color="#3ab6ff"/></linearGradient>
<linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#6e4a0c"/><stop offset="0.25" stop-color="#c69231"/><stop offset="0.45" stop-color="#fff2c4"/><stop offset="0.55" stop-color="#e2b555"/><stop offset="0.85" stop-color="#8a5e14"/><stop offset="1" stop-color="#d7a84a"/></linearGradient>
<linearGradient id="s" x1="0" x2="1"><stop offset="0" stop-color="#7d858f"/><stop offset="0.45" stop-color="#ffffff"/><stop offset="1" stop-color="#8e96a1"/></linearGradient>
<linearGradient id="r" x1="0" x2="1"><stop offset="0" stop-color="#020308"/><stop offset="0.35" stop-color="#2c3245"/><stop offset="0.42" stop-color="#8a93ad"/><stop offset="0.5" stop-color="#1c2130"/><stop offset="0.92" stop-color="#05070d"/><stop offset="1" stop-color="#2ea8ff"/></linearGradient>
<filter id="f" x="-60%" y="-20%" width="220%" height="140%"><feDropShadow dx="5" dy="9" stdDeviation="6" flood-color="#000" flood-opacity="0.55"/></filter>
</defs>
<g filter="url(#f)">
<path d="M-7 -30 L-2.5 -4 L2.5 -4 L7 -30 Z" fill="#0b0d14"/>
<path d="M0 0 C -2.5 -9 -10.5 -20 -11 -37 L 11 -37 C 10.5 -20 2.5 -9 0 0 Z" fill="url(#g)"/>
<path d="M0 -3 C -1.6 -10 -6 -18 -6.5 -30 L 6.5 -30 C 6 -18 1.6 -10 0 -3 Z" fill="url(#s)" opacity="0.9"/>
<path d="M0 -2 L0 -23" stroke="#3d2a06" stroke-width="1" stroke-linecap="round"/>
<path d="M0 -27.5 C -2.6 -30 -2.6 -24 0 -22.5 C 2.6 -24 2.6 -30 0 -27.5 Z" fill="#3d2a06"/>
<path d="M-3 -31 C -5.5 -27 -5 -22 -2.5 -18" stroke="#6b5420" stroke-width="0.5" fill="none" opacity="0.7"/>
<path d="M3 -31 C 5.5 -27 5 -22 2.5 -18" stroke="#6b5420" stroke-width="0.5" fill="none" opacity="0.7"/>
<path d="M-10.5 -37 L-12 -78 L12 -78 L10.5 -37 Z" fill="url(#r)"/>
<rect x="-12.2" y="-77" width="24.4" height="0.9" fill="#000" opacity="0.5"/>
<rect x="-12.2" y="-74.8" width="24.4" height="0.9" fill="#000" opacity="0.5"/>
<rect x="-12.2" y="-72.6" width="24.4" height="0.9" fill="#000" opacity="0.5"/>
<rect x="-12.2" y="-70.4" width="24.4" height="0.9" fill="#000" opacity="0.5"/>
<rect x="-13.5" y="-85" width="27" height="7" rx="1.5" fill="url(#g)"/>
<rect x="-14.5" y="-88" width="29" height="3" rx="1" fill="url(#g)" opacity="0.85"/>
<path d="M-14.5 -88 L-14.5 -226 Q -14.5 -246 0 -248 Q 14.5 -246 14.5 -226 L 14.5 -88 Z" fill="url(#l)"/>
<rect x="-4.6" y="-236" width="2.2" height="140" rx="1.1" fill="#ffffff" opacity="0.55"/>
<rect x="6" y="-230" width="1.2" height="128" rx="0.6" fill="#bfe0ff" opacity="0.25"/>
<rect x="-14.6" y="-176" width="29.2" height="6" fill="url(#g)"/>
<text x="0" y="-160" text-anchor="middle" font-family="sans-serif" font-size="4.2" font-weight="700" fill="#e9c97a" opacity="0.8" letter-spacing="1.2">ALZARA</text>
<path d="M11 -232 L16.5 -232 L16.5 -146 Q 16.5 -139 12.5 -138 L 11 -138 Z" fill="url(#g)"/>
<circle cx="14.2" cy="-141" r="2.8" fill="url(#g)"/>
<ellipse cx="0" cy="-247" rx="5" ry="2" fill="url(#g)"/>
</g>
</svg>`;

/** Size of the pen picture in scene units, and where the nib tip sits inside it. */
export const PEN_BOX = { w: 60, h: 280 };
export const PEN_TIP = { x: 30, y: 260 };

export function loadPen(): HTMLImageElement {
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(SVG);
  return img;
}
