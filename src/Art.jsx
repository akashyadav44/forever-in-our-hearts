import { useEffect, useMemo, useRef } from "react";

/* ---------- Genda phool (marigold) ---------- */
export function MarigoldG() {
  return (
    <g>
      <defs>
        <radialGradient id="mg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="48">
          <stop offset="0" stopColor="#c95f00" />
          <stop offset=".45" stopColor="#ff9a1f" />
          <stop offset="1" stopColor="#ffd24a" />
        </radialGradient>
      </defs>
      {Array.from({ length: 16 }).map((_, i) => (
        <ellipse key={i} cx="0" cy="-27" rx="9" ry="19" fill="url(#mg)" stroke="#a24b00" strokeWidth=".6" transform={`rotate(${i * 22.5})`} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={"b" + i} cx="0" cy="-15" rx="6.5" ry="12" fill="#ffb02e" stroke="#a24b00" strokeWidth=".5" transform={`rotate(${i * 30 + 15})`} />
      ))}
      <circle r="8" fill="#8a3f00" />
      <circle r="4" fill="#5a2a00" />
    </g>
  );
}
export function Marigold({ size = 40, className = "", style }) {
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} className={className} style={style} aria-hidden="true">
      <MarigoldG />
    </svg>
  );
}

/* ---------- Lotus ---------- */
export function Lotus({ size = 90, className = "" }) {
  const petal = "M60 62 C46 44 46 22 60 2 C74 22 74 44 60 62Z";
  return (
    <svg viewBox="0 0 120 70" width={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lt" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#d4af37" />
          <stop offset=".6" stopColor="#f6e7b0" />
          <stop offset="1" stopColor="#ffd9e6" />
        </linearGradient>
      </defs>
      {[-72, 72, -46, 46, -22, 22, 0].map((a, i) => (
        <path key={i} d={petal} fill="url(#lt)" stroke="#8a6d1b" strokeWidth=".8" opacity={i < 2 ? 0.75 : 0.95} transform={`rotate(${a} 60 62) ${i < 4 ? "translate(0 0)" : ""}`} />
      ))}
    </svg>
  );
}

/* ---------- Cloud ---------- */
export function Cloud({ className = "", style }) {
  return (
    <svg viewBox="0 0 420 140" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="cl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c9" stopOpacity=".95" />
          <stop offset=".55" stopColor="#e8cf7a" stopOpacity=".55" />
          <stop offset="1" stopColor="#8a6d1b" stopOpacity=".1" />
        </linearGradient>
      </defs>
      <g fill="url(#cl)">
        <circle cx="90" cy="88" r="46" /><circle cx="150" cy="64" r="58" /><circle cx="225" cy="76" r="52" />
        <circle cx="290" cy="60" r="44" /><circle cx="340" cy="92" r="38" /><rect x="60" y="88" width="300" height="42" rx="21" />
      </g>
    </svg>
  );
}

/* ---------- Diya ---------- */
export function Diya({ lit = true, size = 56 }) {
  return (
    <svg viewBox="0 0 80 80" width={size} aria-hidden="true" className="overflow-visible">
      {lit && <circle cx="40" cy="34" r="30" fill="#ffb02e" opacity=".22" />}
      {lit && (
        <path className="flame" d="M40 8 C30 22 30 34 40 42 C50 34 50 22 40 8Z" fill="#ffd24a" style={{ transformOrigin: "40px 42px" }}>
        </path>
      )}
      {lit && <path d="M40 20 C36 28 36 34 40 38 C44 34 44 28 40 20Z" fill="#fff6d6" />}
      <path d="M8 46 Q40 80 72 46 Q40 54 8 46Z" fill="#b8892a" stroke="#6b4e10" strokeWidth="1.5" />
      <path d="M8 46 Q40 38 72 46 Q40 54 8 46Z" fill="#e8cf7a" />
    </svg>
  );
}

/* ---------- Phoolon ki mala (garland) arch ke upar ---------- */
export function Garland() {
  const flowers = useMemo(() => {
    const out = [];
    const N = 13;
    for (let i = 0; i < N; i++) {
      const t = Math.PI - (Math.PI * i) / (N - 1);
      out.push({ x: 210 + 190 * Math.cos(t), y: 215 - 190 * Math.sin(t), s: 0.34 + (i % 2) * 0.05, r: i * 40 });
    }
    for (let k = 1; k <= 5; k++) {
      out.push({ x: 20, y: 215 + k * 40, s: 0.3 - k * 0.012, r: k * 33 });
      out.push({ x: 400, y: 215 + k * 40, s: 0.3 - k * 0.012, r: k * 57 });
    }
    return out;
  }, []);
  return (
    <svg viewBox="0 0 420 460" className="absolute -top-6 left-1/2 -translate-x-1/2 w-[112%] max-w-none pointer-events-none z-20" aria-hidden="true">
      <defs><g id="mg-flower"><MarigoldG /></g></defs>
      <path d="M20 215 A190 190 0 0 1 400 215" fill="none" stroke="#2f6b2a" strokeWidth="9" strokeLinecap="round" />
      {flowers.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`}>
          <ellipse cx="0" cy="38" rx="9" ry="24" fill="#2f6b2a" transform="rotate(40)" />
          <use href="#mg-flower" />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Taare ---------- */
export function Stars({ n = 90 }) {
  const stars = useMemo(() => Array.from({ length: n }, () => ({ x: Math.random() * 100, y: Math.random() * 100, s: Math.random() * 2 + 0.6, d: Math.random() * 6, o: Math.random() * 0.6 + 0.3 })), [n]);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {stars.map((s, i) => (
        <span key={i} className="twinkle absolute rounded-full bg-gold-soft" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, opacity: s.o, animationDelay: `${s.d}s` }} />
      ))}
    </div>
  );
}

/* ---------- Phool ki barish (canvas, phone ke liye halka) ---------- */
export function PetalRain() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current, ctx = c.getContext("2d");
    const mobile = innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
    const MAX = mobile ? 6 : 30, EVERY = mobile ? 2000 : 700, BURST = mobile ? 20 : 70;
    let W, H, raf = 0, last = 0;
    const petals = [];
    const colors = ["#ff9a1f", "#ffb02e", "#ffd24a", "#f6e7b0", "#e8a0b4"];
    const resize = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
    resize(); addEventListener("resize", resize);
    const add = (x, y, burst) => petals.push({
      x, y, r: 5 + Math.random() * 5, rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.05,
      vx: burst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 0.4,
      vy: burst ? -4 - Math.random() * 6 : 0.5 + Math.random() * 0.6,
      g: burst ? 0.09 : 0, ph: Math.random() * 6.3, col: colors[(Math.random() * colors.length) | 0],
    });
    const onBurst = (e) => { const { x = W / 2, y = H * 0.7, n = BURST } = e.detail || {}; for (let i = 0; i < Math.min(n, BURST); i++) add(x, y, true); };
    addEventListener("petals", onBurst);
    const loop = (t) => {
      if (t - last > EVERY && petals.length < MAX) { add(Math.random() * W, -20, false); last = t; }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.vy = Math.min(p.vy + p.g, 2.2); if (p.g) p.vx *= 0.99;
        p.x += p.vx + Math.sin(t / 900 + p.ph) * 0.6; p.y += p.vy; p.rot += p.vr;
        if (p.y > H + 30) { petals.splice(i, 1); continue; }
        const cs = Math.cos(p.rot), sn = Math.sin(p.rot);
        ctx.setTransform(cs, sn, -sn, cs, p.x, p.y);
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.5, 0, 0, 6.3); ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("petals", onBurst); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0 z-40 pointer-events-none" aria-hidden="true" />;
}

export const offerFlowers = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent("petals", { detail: { x: r.left + r.width / 2, y: r.top, n: 70 } }));
};
