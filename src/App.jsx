import { useEffect, useRef, useState } from "react";
import { useStore, uid, fileToDataUrl } from "./store.js";
import { hasBackend, fetchTributes, fetchPhotos, addTribute as addRemoteTribute, uploadPhoto, deletePhoto, deleteTribute, initAuth, onAuth } from "./shared.js";
import Admin from "./Admin.jsx";
import QRCard from "./QRCard.jsx";
import { GALLERY, MEMORY_VIDEO, TRIBUTE_FILM, TIMELINE, mapTarget } from "./media.js";
import { Marigold, Lotus, Cloud, Diya, Garland, Stars, PetalRain, offerFlowers } from "./Art.jsx";

const NAME = "Subedar Singh Yadav";
const DATES = "1 January 1950  –  16 December 2026";
const PHOTO = "/dadaji.jpeg";
const HERO_IMG = "/heaven-hero.jpeg";
const TRIBUTE_IMG = "/shraddhanjali.jpeg";
// Apna swarg ka PNG lagana ho: usko public/swarg.png rakho aur .env mein VITE_HEAVEN_BG=/swarg.png likho
const HEAVEN_BG = import.meta.env.VITE_HEAVEN_BG;

function useHash() {
  const [h, setH] = useState(window.location.hash);
  useEffect(() => {
    const f = () => setH(window.location.hash);
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return h;
}


// Spam se bachne ke liye: ek browser se ghante mein limited posts
function allowed(key, max) {
  try {
    const now = Date.now();
    const arr = JSON.parse(localStorage.getItem(key) || "[]").filter((t) => now - t < 3600e3);
    if (arr.length >= max) return false;
    arr.push(now);
    localStorage.setItem(key, JSON.stringify(arr));
  } catch { /* ignore */ }
  return true;
}

function Heading({ children, sub }) {
  return (
    <div className="text-center mb-14">
      <Lotus size={84} className="mx-auto mb-3 md:drop-shadow-[0_0_14px_rgba(212,175,55,.6)]" />
      <h2 className="font-display text-4xl md:text-6xl gold-text">{children}</h2>
      {sub && <p className="mt-3 text-bone/65 max-w-xl mx-auto">{sub}</p>}
    </div>
  );
}

function Hero() {
  return (
    <header className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center text-center px-6 pt-20 pb-64">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,#4a350c_0%,#1a1204_42%,#050505_78%)]" />
      {HEAVEN_BG && <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: `url(${HEAVEN_BG})` }} />}
      <Stars n={40} />
      <div className="halo" />

      <p className="relative font-deva text-gold-soft text-lg md:text-2xl tracking-wide">ॐ शान्तिः शान्तिः शान्तिः</p>
      <h1 className="relative mt-4 font-display text-5xl md:text-8xl leading-[1.02] gold-text md:drop-shadow-[0_0_30px_rgba(212,175,55,.35)]">Forever in Our Hearts</h1>
      <p className="relative mt-3 font-deva text-xl md:text-3xl text-bone/90">सदा हमारे दिलों में</p>

      {/* Mandir jaisa arch frame, phoolon ki mala aur diye */}
      <div className="relative mt-16 w-[290px] sm:w-[380px] md:w-[460px]">
        <div className="breathe absolute -inset-10 rounded-full glow" />
        <Garland />
        <div className="hero-photo relative rounded-t-full border-2 border-gold p-2 bg-night shadow-[0_0_60px_rgba(212,175,55,.45)]">
          <img src={HERO_IMG} alt={`${NAME} – Om Shanti`} className="w-full aspect-[1214/1295] object-cover object-top rounded-t-full" />
        </div>
        <div className="absolute -bottom-8 -left-14 z-30 hidden sm:block"><Diya size={64} /></div>
        <div className="absolute -bottom-8 -right-14 z-30 hidden sm:block"><Diya size={64} /></div>
        <Lotus size={150} className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-30 md:drop-shadow-[0_0_18px_rgba(212,175,55,.7)]" />
      </div>

      <p className="relative mt-24 font-display italic text-3xl md:text-5xl text-bone">{NAME}</p>
      <p className="relative mt-3 font-display text-xl md:text-2xl tracking-[0.12em] text-gold-soft">{DATES}</p>
      <p className="relative mt-3 text-bone/70">Remembered with love by his family.</p>
      <div className="relative mt-9 flex flex-wrap gap-4 justify-center">
        <button onClick={offerFlowers} className="btn btn-solid">Offer flowers</button>
        <a href="#shraddhanjali" className="btn">Light a diya</a>
        <a href="#tributes" className="btn">Leave a tribute</a>
      </div>

      {/* Swarg ke badal */}
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-gold/35 via-gold/10 to-transparent pointer-events-none" />
      <Cloud className="cloud-a absolute -bottom-10 -left-10 w-[75%] md:w-[55%] opacity-90" />
      <Cloud className="cloud-b absolute -bottom-14 -right-16 w-[85%] md:w-[60%] opacity-90" />
      <Cloud className="cloud-a hidden md:block absolute -bottom-20 left-[20%] w-[70%] md:w-[50%] opacity-70" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-night to-transparent" />
    </header>
  );
}


function MemoryVideo() {
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);
  const play = () => { setPlaying(true); ref.current?.play(); };
  return (
    <section id="memory" className="relative z-10 px-6 py-28 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full glow pointer-events-none" />
      <div className="relative max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div className="text-center md:text-left order-2 md:order-1">
          <Lotus size={84} className="mx-auto md:mx-0 mb-3 md:drop-shadow-[0_0_14px_rgba(212,175,55,.6)]" />
          <p className="font-deva text-2xl text-gold-soft">उनके साथ एक पल</p>
          <h2 className="mt-2 font-display text-4xl md:text-6xl gold-text leading-tight">A moment with Dadaji</h2>
          <p className="mt-5 text-bone/70 max-w-sm mx-auto md:mx-0 leading-relaxed">A short video that will always stay with us. Press play.</p>
        </div>
        <div className="order-1 md:order-2 relative mx-auto w-[250px] sm:w-[290px]">
          <div className="breathe absolute -inset-8 rounded-[3rem] glow" />
          <div className="relative rounded-t-full rounded-b-3xl border-2 border-gold p-2 bg-night shadow-[0_0_60px_rgba(212,175,55,.4)]">
            <div className="relative overflow-hidden rounded-t-full rounded-b-2xl aspect-[9/16] bg-night">
              <video ref={ref} src={MEMORY_VIDEO.src} poster={MEMORY_VIDEO.poster} className="absolute inset-0 w-full h-full object-cover" playsInline controls={playing} preload="metadata" onEnded={() => setPlaying(false)} />
              {!playing && (
                <button onClick={play} aria-label="Play video" className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-night/70 via-night/10 to-night/30 group">
                  <span className="grid place-items-center h-20 w-20 rounded-full border-2 border-gold bg-night/60 backdrop-blur text-gold group-hover:bg-gold group-hover:text-night transition-colors">
                    <svg viewBox="0 0 24 24" className="h-8 w-8 ml-1" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </button>
              )}
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 z-10"><Diya size={52} /></div>
        </div>
      </div>
    </section>
  );
}

function Timeline({ items }) {
  const key = (t) => t.order ?? (parseInt(t.year, 10) || 9999);
  const sorted = [...items].sort((a, b) => key(a) - key(b));
  return (
    <section id="journey" className="relative z-10 px-6 py-28">
      <Heading sub="Moments from his life, shared by the people who knew him.">Life journey</Heading>
      {sorted.length === 0 ? (
        <p className="text-center text-bone/50 max-w-md mx-auto">The family is still gathering his story. Check back soon.</p>
      ) : (
        <ol className="relative max-w-3xl mx-auto">
          <span className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold to-transparent" />
          {sorted.map((t, i) => (
            <li key={t.id} className={`relative pl-14 md:pl-0 mb-14 md:w-1/2 ${i % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}>
              <Marigold size={30} className={`absolute top-0 left-0 md:left-auto ${i % 2 ? "md:-left-[15px]" : "md:-right-[15px]"} md:drop-shadow-[0_0_10px_#ff9a1f]`} style={{ marginLeft: 1 }} />
              <p className="font-display text-3xl text-gold">{t.year}</p>
              <h3 className="font-display text-2xl">{t.title}</h3>
              {t.text && <p className="mt-2 text-bone/75 leading-relaxed">{t.text}</p>}
              {t.image && <img src={t.image} alt={t.title} className="mt-4 w-full max-h-64 object-cover border border-gold/40" />}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function PhotoUpload({ onUpload }) {
  const [files, setFiles] = useState([]);
  const [fileKey, setFileKey] = useState(0);
  const [caption, setCaption] = useState("");
  const [name, setName] = useState("");
  const [trap, setTrap] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    if (trap) return;
    if (!files.length) return setMsg({ ok: false, t: "Please choose a photo first." });
    if (!allowed("up-photo", 10)) return setMsg({ ok: false, t: "You have shared many photos in the last hour. Please try again later." });
    setBusy(true); setMsg(null);
    try {
      await onUpload(files, caption, name);
      setFiles([]); setCaption(""); setFileKey((k) => k + 1);
      setMsg({ ok: true, t: "Thank you. Your photo is now in the gallery." });
    } catch (err) {
      console.error(err);
      setMsg({ ok: false, t: "Upload failed. Please check your internet and try again." });
    }
    setBusy(false);
  };
  return (
    <form onSubmit={submit} className="glass max-w-xl mx-auto mb-14 p-6 space-y-4 text-center">
      <p className="font-display text-2xl text-gold">Share a photo of Dadaji</p>
      <p className="text-sm text-bone/65">If you knew him, add your photo to this gallery. Up to 5 photos at a time.</p>
      <input key={fileKey} type="file" accept="image/*" multiple className="field text-sm file:mr-4 file:border-0 file:bg-gold file:px-3 file:py-1 file:text-night"
        onChange={(e) => setFiles([...e.target.files].filter((f) => f.type.startsWith("image/")).slice(0, 5))} />
      <input className="field" maxLength={80} placeholder="Your name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
      <input className="field" maxLength={200} placeholder="Caption (optional)" value={caption} onChange={(e) => setCaption(e.target.value)} />
      <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
      <button disabled={busy} className="btn btn-solid w-full disabled:opacity-60">{busy ? "Uploading…" : "Upload photo"}</button>
      {msg && <p role="status" className={msg.ok ? "text-gold-soft" : "text-red-400"}>{msg.t}</p>}
      {!hasBackend && <p className="text-xs text-bone/40">Shared storage is not connected yet, so photos are saved on this device only.</p>}
    </form>
  );
}

function Gallery({ items, onUpload, canDelete, onDelete }) {
  const [open, setOpen] = useState(null);
  const all = [{ id: "original", src: PHOTO, caption: NAME }, ...GALLERY, ...items];
  const dyn = new Set(items.map((i) => i.id));
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <section id="gallery" className="relative z-10 px-6 py-28 bg-gradient-to-b from-transparent via-gold/[0.06] to-transparent">
      <Heading sub="Tap a photo to see it larger.">Photo gallery</Heading>
      <PhotoUpload onUpload={onUpload} />
      <div className="max-w-6xl mx-auto columns-2 md:columns-3 gap-5">
        {all.map((p) => (
          <div key={p.id} className="relative mb-5 break-inside-avoid">
            <button onClick={() => setOpen(p)} className="group block w-full relative overflow-hidden p-1.5 border border-gold/40 bg-night/60 hover:border-gold hover:shadow-[0_0_30px_rgba(212,175,55,.35)] transition-all duration-500">
              <img src={p.src} alt={p.caption || NAME} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" />
              {p.caption && <span className="absolute inset-x-1.5 bottom-1.5 p-3 text-left text-sm bg-gradient-to-t from-night/90 to-transparent">{p.caption}</span>}
            </button>
            {dyn.has(p.id) && canDelete(p) && (
              <button onClick={() => onDelete(p)} aria-label="Delete this photo" className="absolute top-3 right-3 z-10 bg-night/90 border border-gold text-gold text-xs px-2 py-1 hover:bg-gold hover:text-night">Delete</button>
            )}
          </div>
        ))}
      </div>
      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-night/95 flex flex-col items-center justify-center p-4" onClick={() => setOpen(null)}>
          <img src={open.src} alt={open.caption || NAME} className="max-h-[80vh] max-w-full border-2 border-gold/60 shadow-[0_0_60px_rgba(212,175,55,.35)]" />
          {open.caption && <p className="mt-4 font-display italic text-xl">{open.caption}</p>}
          <button className="btn mt-6" onClick={() => setOpen(null)}>Close</button>
        </div>
      )}
    </section>
  );
}

function embedUrl(u) {
  const m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

function Video({ url }) {
  const src = url || TRIBUTE_FILM.src;
  const yt = url ? embedUrl(url) : null;
  const [ratio, setRatio] = useState(16 / 9);
  const portrait = !yt && ratio < 1;
  return (
    <section id="video" className="relative z-10 px-6 py-28">
      <Heading sub="A short film made with love for him.">Tribute film</Heading>
      <div className={`mx-auto p-2 border border-gold/50 shadow-[0_0_70px_rgba(212,175,55,.25)] ${portrait ? "max-w-[330px]" : "max-w-4xl"}`}>
        <div className="relative overflow-hidden bg-night" style={{ aspectRatio: yt ? "16 / 9" : ratio }}>
          {yt ? (
            <iframe className="absolute inset-0 w-full h-full" src={yt} title="Tribute film" allowFullScreen />
          ) : (
            <video className="absolute inset-0 w-full h-full" src={src} controls playsInline preload="metadata" poster={url ? PHOTO : TRIBUTE_FILM.poster}
              onLoadedMetadata={(e) => e.currentTarget.videoWidth && setRatio(e.currentTarget.videoWidth / e.currentTarget.videoHeight)} />
          )}
        </div>
      </div>
    </section>
  );
}

function Shraddhanjali() {
  const [n, setN] = useState(() => Number(localStorage.getItem("diyas") || 0));
  const light = (e) => {
    const v = n + 1;
    setN(v);
    localStorage.setItem("diyas", String(v));
    offerFlowers(e);
  };
  return (
    <section id="shraddhanjali" className="relative z-10 px-6 py-28 text-center bg-gradient-to-b from-transparent via-gold/[0.07] to-transparent">
      <Heading sub="Light a diya and offer flowers.">Shraddhanjali</Heading>
      <p className="font-deva text-3xl text-gold-soft mb-10">श्रद्धांजलि</p>
      <div className="relative mx-auto w-[260px] sm:w-[320px]">
        <div className="breathe absolute -inset-8 rounded-[3rem] glow" />
        <div className="relative rounded-t-full border-2 border-gold p-2 bg-night shadow-[0_0_60px_rgba(212,175,55,.4)]">
          <img src={TRIBUTE_IMG} alt={`${NAME} – Shraddhanjali`} loading="lazy" className="w-full aspect-[9/16] object-cover object-top rounded-t-full" />
        </div>
      </div>
      <div className="relative z-10 -mt-9 mb-8 flex items-end justify-center gap-1 sm:gap-3">
        <Marigold size={34} className="md:drop-shadow-[0_0_10px_#ff9a1f]" />
        <Marigold size={46} className="md:drop-shadow-[0_0_10px_#ff9a1f]" />
        <Lotus size={120} className="md:drop-shadow-[0_0_16px_rgba(212,175,55,.8)]" />
        <Marigold size={46} className="md:drop-shadow-[0_0_10px_#ff9a1f]" />
        <Marigold size={34} className="md:drop-shadow-[0_0_10px_#ff9a1f]" />
      </div>
      <div className="-mt-6 mb-12">
        <p className="font-display italic text-3xl md:text-4xl text-bone">{NAME}</p>
        <p className="mt-2 font-display text-lg md:text-xl tracking-[0.12em] text-gold-soft">{DATES}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-3xl mx-auto">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={i < Math.min(n, 9) ? "md:drop-shadow-[0_0_18px_#ffb02e]" : "opacity-35 grayscale"}>
            <Diya lit={i < Math.min(n, 9)} size={64} />
          </div>
        ))}
      </div>
      <button onClick={light} className="btn btn-solid mt-12">Light a diya & offer flowers</button>
      {n > 0 && <p className="mt-4 text-sm text-bone/50">{n} diya{n > 1 ? "s" : ""} lit from this device</p>}
    </section>
  );
}


function ShokPatra() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const events = [
    { name: "दशगात्र", en: "Dashgatra", date: "25 December 2026", day: "शुक्रवार (Friday)" },
    { name: "ब्रह्म-भोज", en: "Brahm-Bhoj", date: "28 December 2026", day: "सोमवार (Monday)", time: "अपराह्न 12 बजे" },
  ];
  return (
    <section id="shok-patra" className="relative z-10 px-6 py-28">
      <Heading sub="The condolence notice and ceremony programme, shared by the family.">Shok-Patra</Heading>
      <p className="font-deva text-3xl text-gold-soft text-center -mt-8 mb-12">शोक – पत्र</p>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <button onClick={() => setOpen(true)} className="group relative p-2 border-2 border-gold bg-night shadow-[0_0_50px_rgba(212,175,55,.3)] hover:shadow-[0_0_70px_rgba(212,175,55,.5)] transition-shadow" aria-label="View the condolence notice in full size">
          <img src="/shok-patra.jpeg" alt="शोक-पत्र" loading="lazy" className="w-full" />
          <span className="absolute bottom-4 right-4 bg-night/85 border border-gold px-3 py-1 text-sm text-gold">Tap to enlarge</span>
        </button>
        <div className="space-y-5">
          <p className="font-deva text-lg leading-loose text-bone/90">
            अत्यन्त दुःख के साथ सूचित करना पड़ रहा है कि पूज्य श्री सुबेदार सिंह यादव का देहान्त दिनांक 16.12.2026 को हो गया है। निम्नवत् लौकिक कार्यक्रम में सम्मिलित होकर दिवंगत आत्मा को शान्ति प्रदान करें।
          </p>
          {events.map((e) => (
            <div key={e.en} className="glass p-5 flex items-center gap-5">
              <Marigold size={44} className="shrink-0 md:drop-shadow-[0_0_10px_#ff9a1f]" />
              <div>
                <p className="font-deva text-2xl text-gold">{e.name} <span className="font-display text-lg text-bone/60">({e.en})</span></p>
                <p className="text-bone">{e.date}, {e.day}</p>
                {e.time && <p className="text-sm text-bone/65">{e.time}</p>}
              </div>
            </div>
          ))}
          <p className="font-deva text-bone/75 leading-relaxed">विनीत: जितेन्द्र सिंह यादव<br />शोकाकुल: भोला सिंह यादव एवं यादव समस्त परिवार।</p>
          <a href="#location" className="btn">See directions to the house</a>
        </div>
      </div>
      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-night/95 flex flex-col items-center justify-center p-4" onClick={() => setOpen(false)}>
          <img src="/shok-patra.jpeg" alt="शोक-पत्र" className="max-h-[82vh] max-w-full border-2 border-gold/60" />
          <div className="mt-5 flex gap-4" onClick={(e) => e.stopPropagation()}>
            <a className="btn" href="/shok-patra.jpeg" download="shok-patra.jpeg">Download</a>
            <button className="btn btn-solid" onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}

function Location() {
  const t = mapTarget();
  return (
    <section id="location" className="relative z-10 px-6 py-28 bg-gradient-to-b from-transparent via-gold/[0.06] to-transparent">
      <Heading sub="For the ceremonies and for reaching the house.">Directions to the house</Heading>
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-2 space-y-5">
          <p className="font-deva text-xl leading-loose text-bone/90">
            ग्राम – नाटी, पो० – कैथी,<br />थाना – सोनहन,<br />जिला – कैमूर (भभुआ),<br />बिहार – 821109
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-solid" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${t}`}>Get directions</a>
            <a className="btn" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${t}`}>Open in Google Maps</a>
          </div>
        </div>
        <div className="md:col-span-3 p-2 border-2 border-gold shadow-[0_0_50px_rgba(212,175,55,.25)]">
          <iframe title="Map to the house" className="w-full aspect-[4/3] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${t}&z=15&output=embed`} />
        </div>
      </div>
    </section>
  );
}

function Tributes({ items, add, canDelete, onDelete }) {
  const [form, setForm] = useState({ name: "", relation: "", text: "", site: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const btn = e.nativeEvent.submitter;
    if (form.site) return;
    if (!form.name.trim() || !form.text.trim()) return;
    if (!allowed("up-tribute", 5)) return setErr("You have posted several tributes in the last hour. Please try again later.");
    setBusy(true); setErr("");
    try {
      await add({ id: uid(), name: form.name, relation: form.relation, text: form.text, date: new Date().toISOString() });
      setForm({ name: "", relation: "", text: "", site: "" });
      if (btn) offerFlowers({ currentTarget: btn });
    } catch (e2) {
      console.error(e2);
      setErr("Could not post your tribute. Please check your internet and try again.");
    }
    setBusy(false);
  };
  const sorted = [...items].sort((a, b) => new Date(b.date) - new Date(a.date));
  return (
    <section id="tributes" className="relative z-10 px-6 py-28">
      <Heading sub="Write a few words in his memory. Everyone who visits can read them.">Family tributes</Heading>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
        <form onSubmit={submit} className="glass lg:col-span-2 space-y-4 self-start p-6">
          <input className="field" maxLength={80} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="field" maxLength={80} placeholder="Relation (e.g. grandson, neighbour)" value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })} />
          <textarea className="field min-h-36" maxLength={1500} placeholder="Your message" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} required />
          <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.site} onChange={(e) => setForm({ ...form, site: e.target.value })} />
          <button disabled={busy} className="btn btn-solid w-full disabled:opacity-60">{busy ? "Posting…" : "Post tribute"}</button>
          {err && <p role="status" className="text-red-400 text-sm">{err}</p>}
          {!hasBackend && <p className="text-xs text-bone/40">Shared storage is not connected yet, so tributes are saved on this device only.</p>}
        </form>
        <div className="lg:col-span-3 space-y-5">
          {sorted.length === 0 && <p className="text-bone/50">No tributes yet. Be the first to write one.</p>}
          {sorted.map((t) => (
            <blockquote key={t.id} className="glass relative p-6 pl-8">
              <Marigold size={26} className="absolute -left-3 top-5" />
              <p className="font-display text-xl md:text-2xl leading-snug whitespace-pre-line">{t.text}</p>
              <footer className="mt-3 text-sm text-gold">{t.name}{t.relation && <span className="text-bone/55">, {t.relation}</span>}{canDelete(t) && <button onClick={() => onDelete(t)} className="ml-4 text-xs text-bone/50 hover:text-gold underline">Delete</button>}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const hash = useHash();
  const { data, update, setData } = useStore();
  const [remote, setRemote] = useState({ tributes: [], photos: [] });
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!hasBackend) return;
    initAuth().then(setUser).catch(() => {});
    const { data: sub } = onAuth(setUser);
    fetchTributes().then((tributes) => setRemote((r) => ({ ...r, tributes }))).catch(console.error);
    fetchPhotos().then((photos) => setRemote((r) => ({ ...r, photos }))).catch(console.error);
    return () => sub.subscription.unsubscribe();
  }, []);

  if (hash.startsWith("#/admin")) return <Admin data={data} update={update} setData={setData} />;

  const tributes = hasBackend ? remote.tributes : data.tributes;
  const photos = hasBackend ? remote.photos : data.gallery;
  const isAdmin = !!user && !user.is_anonymous;
  const canDelete = (item) => (hasBackend ? isAdmin || (!!user && item.owner === user.id) : true);
  const failMsg = "Could not delete. You can only delete what you uploaded from this browser.";
  const delPhoto = async (p) => {
    if (!window.confirm("Delete this photo?")) return;
    try {
      if (hasBackend) { await deletePhoto(p); setRemote((r) => ({ ...r, photos: r.photos.filter((x) => x.id !== p.id) })); }
      else update("gallery", (l) => l.filter((x) => x.id !== p.id));
    } catch (e) { console.error(e); alert(failMsg); }
  };
  const delTribute = async (t) => {
    if (!window.confirm("Delete this tribute?")) return;
    try {
      if (hasBackend) { await deleteTribute(t); setRemote((r) => ({ ...r, tributes: r.tributes.filter((x) => x.id !== t.id) })); }
      else update("tributes", (l) => l.filter((x) => x.id !== t.id));
    } catch (e) { console.error(e); alert(failMsg); }
  };
  const addTribute = async (t) => {
    if (hasBackend) {
      const saved = await addRemoteTribute(t);
      setRemote((r) => ({ ...r, tributes: [saved, ...r.tributes] }));
    } else update("tributes", (l) => [...l, t]);
  };
  const addPhotos = async (files, caption, uploader) => {
    for (const f of files) {
      if (hasBackend) {
        const p = await uploadPhoto(f, caption, uploader);
        setRemote((r) => ({ ...r, photos: [p, ...r.photos] }));
      } else {
        const src = await fileToDataUrl(f);
        update("gallery", (l) => [...l, { id: uid(), src, caption: [caption, uploader && `by ${uploader}`].filter(Boolean).join(" · ") }]);
      }
    }
  };

  return (
    <>
      <PetalRain />
      <div className="fixed inset-0 z-0 pointer-events-none"><Stars n={30} /></div>
      <Hero />
      <MemoryVideo />
      <Timeline items={[...TIMELINE, ...data.timeline]} />
      <Gallery items={photos} onUpload={addPhotos} canDelete={canDelete} onDelete={delPhoto} />
      <Video url={data.videoUrl} />
      <Shraddhanjali />
      <ShokPatra />
      <Location />
      <Tributes items={tributes} add={addTribute} canDelete={canDelete} onDelete={delTribute} />
      <div className="relative z-10"><QRCard /></div>
      <footer className="relative z-10 py-12 text-center text-bone/45 text-sm">
        <Lotus size={60} className="mx-auto mb-3 opacity-80" />
        In loving memory of {NAME}. <a href="#/admin" className="hover:text-gold">Family login</a>
      </footer>
    </>
  );
}
