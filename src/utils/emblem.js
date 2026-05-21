import { LOGO_PATH } from '../data/badges.js'

export function makeEmblem(text, theme) {
    const cx = 26, cy = 26;
    const uid = theme;
    const variant = 'v4';
    /** Was 22.8 — nudge outward so the face meets the rim under AA (closes hairline gap vs. dark vignette band). */
    const faceR = 23.2;
    const r = 19.5;
    const chars = text.split('');
    const angleStep = (Math.PI * 2) / chars.length;
    const startAngle = -Math.PI / 2;

    const configs = {
      v4: { 
        rim: { c1: '#F5E6C4', c2: '#D4AF37', c3: '#A67C00', c4: '#4B3621' },
        face: { c1: '#E6BE8A', c2: '#C5A059', c3: '#8B6508' },
        text: { fill: '#8B6508', shadow: 'rgba(0,0,0,0.4)', light: 'rgba(255,255,255,0.5)' },
        sheen: { op: 0.5, rot: -15 },
        grain: false
      }
    };

    const cfg = configs[variant];
    const charPaths = chars.map((ch, i) => {
      if (ch === ' ') return '';
      const angle = startAngle + i * angleStep;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      const rot = (angle * 180 / Math.PI) + 90;
      const xs = (x + 0.4).toFixed(2);
      const ys = (y + 0.6).toFixed(2);
      const xh = (x - 0.2).toFixed(2);
      const yh = (y - 0.3).toFixed(2);
      const xb = x.toFixed(2);
      const yb = y.toFixed(2);
      return `
        <text x="${xs}" y="${ys}" transform="rotate(${rot},${xs},${ys})"
          font-family="Inter,sans-serif" font-size="4.8" font-weight="700"
          fill="${cfg.text.shadow}" text-anchor="middle" dominant-baseline="middle">${ch}</text>
        <text x="${xh}" y="${yh}" transform="rotate(${rot},${xh},${yh})"
          font-family="Inter,sans-serif" font-size="4.8" font-weight="700"
          fill="${cfg.text.light}" text-anchor="middle" dominant-baseline="middle">${ch}</text>
        <text x="${xb}" y="${yb}" transform="rotate(${rot},${xb},${yb})"
          font-family="Inter,sans-serif" font-size="4.8" font-weight="700"
          fill="${cfg.text.fill}" text-anchor="middle" dominant-baseline="middle">${ch}</text>
      `;
    }).join('');

    const s = 0.55;
    const lx = cx - (22 * s) / 2;
    const ly = cy - (39 * s) / 2;

    return `
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg" class="emblem-svg">
        <defs>
          <radialGradient id="cr-${uid}-${variant}" cx="36%" cy="26%" r="80%">
            <stop offset="0%" stop-color="${cfg.rim.c1}"/>
            <stop offset="30%" stop-color="${cfg.rim.c2}"/>
            <stop offset="65%" stop-color="${cfg.rim.c3}"/>
            <stop offset="100%" stop-color="${cfg.rim.c4}"/>
          </radialGradient>
          <radialGradient id="cf-${uid}-${variant}" cx="40%" cy="30%" r="72%">
            <stop offset="0%" stop-color="${cfg.face.c1}"/>
            <stop offset="55%" stop-color="${cfg.face.c2}"/>
            <stop offset="100%" stop-color="${cfg.face.c3}"/>
          </radialGradient>
          <radialGradient id="cs-${uid}-${variant}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.5)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
          </radialGradient>
          <radialGradient id="cv-${uid}-${variant}" cx="65%" cy="78%" r="60%">
            <stop offset="0%" stop-color="rgba(0,0,0,0)"/>
            <stop offset="100%" stop-color="rgba(0,0,0,0.4)"/>
          </radialGradient>
          <!-- Live coin lighting — gradient stays centered on its owning ellipse (objectBoundingBox),
               so moving the ellipse moves the highlight. -->
          <radialGradient id="ch-${uid}-${variant}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.7"/>
            <stop offset="35%" stop-color="#fffaeb" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#fffaeb" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="cl-${uid}-${variant}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffe8b4" stop-opacity="0.55"/>
            <stop offset="55%" stop-color="#ffe8b4" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#ffe8b4" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="cg-${uid}-${variant}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#2d1c05" stop-opacity="0.55"/>
            <stop offset="55%" stop-color="#2d1c05" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#2d1c05" stop-opacity="0"/>
          </radialGradient>
          <clipPath id="clip-face-${uid}-${variant}">
            <circle cx="26" cy="26" r="${faceR}"/>
          </clipPath>
        </defs>
        <g>
          <circle cx="26" cy="26" r="25.5" fill="url(#cr-${uid}-${variant})"/>
          <circle cx="26" cy="26" r="25.5" fill="url(#cv-${uid}-${variant})"/>
          <circle cx="26" cy="26" r="${faceR}" fill="url(#cf-${uid}-${variant})"/>
          <g clip-path="url(#clip-face-${uid}-${variant})">
            <ellipse class="coin-ground" cx="14" cy="40" rx="26" ry="22" fill="url(#cg-${uid}-${variant})"/>
            <ellipse class="coin-halo" cx="38" cy="18" rx="30" ry="24" fill="url(#cl-${uid}-${variant})"/>
            <g class="live-sheen" style="transform-origin: 26px 26px;">
              <ellipse cx="26" cy="26" rx="35" ry="12" fill="url(#cs-${uid}-${variant})" opacity="${cfg.sheen.op * 0.6}" transform="rotate(${cfg.sheen.rot}, 26, 26)"/>
            </g>
            <ellipse class="coin-hot" cx="38" cy="18" rx="11" ry="8" fill="url(#ch-${uid}-${variant})"/>
          </g>
          ${charPaths}
          <g transform="translate(${(lx+0.4).toFixed(2)}, ${(ly+0.6).toFixed(2)}) scale(${s})" opacity="0.4">
            <path d="${LOGO_PATH}" fill="black"/>
          </g>
          <g transform="translate(${(lx-0.2).toFixed(2)}, ${(ly-0.2).toFixed(2)}) scale(${s})" opacity="0.3">
            <path d="${LOGO_PATH}" fill="white"/>
          </g>
          <g transform="translate(${lx.toFixed(2)}, ${ly.toFixed(2)}) scale(${s})">
            <path d="${LOGO_PATH}" fill="${cfg.text.fill}"/>
          </g>
        </g>
      </svg>
    `;
  }
