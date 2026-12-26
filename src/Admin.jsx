import { useEffect, useState } from "react";
import { uid, fileToDataUrl } from "./store.js";
import { hasBackend, sb, onAuth, signIn, signOut } from "./shared.js";

// NOTE: Ye password sirf browser mein check hota hai. Asli security ke liye backend (Supabase/Firebase) chahiye.
const PASS = import.meta.env.VITE_ADMIN_PASSWORD || "change-this-password";

function Row({ title, sub, onDelete, thumb }) {
  return (
    <div className="flex items-center gap-4 border border-gold/20 p-3">
      {thumb && <img src={thumb} alt="" className="h-14 w-14 object-cover" />}
      <div className="flex-1 min-w-0">
        <p className="truncate">{title}</p>
        {sub && <p className="truncate text-sm text-bone/50">{sub}</p>}
      </div>
      <button className="text-sm text-gold hover:underline" onClick={() => confirm("Delete this?") && onDelete()}>Delete</button>
    </div>
  );
}


function ModeratorLogin() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    sb.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = onAuth(setUser);
    return () => data.subscription.unsubscribe();
  }, []);
  const login = async (e) => {
    e.preventDefault();
    const { error } = await signIn(email, pw);
    setMsg(error ? "Login failed. Email ya password galat hai." : "");
  };
  if (user && !user.is_anonymous)
    return (
      <div className="space-y-3">
        <p className="text-gold-soft">Moderator login chalu hai: {user.email}</p>
        <p className="text-sm text-bone/70">Ab site kholo. Har photo aur tribute par Delete button dikhega.</p>
        <div className="flex gap-3"><a href="#" className="btn">Open site</a><button className="btn" onClick={() => signOut()}>Log out</button></div>
      </div>
    );
  return (
    <form onSubmit={login} className="space-y-3">
      <p className="text-sm text-bone/70">Kisi ki bhi photo ya tribute hatane ke liye Supabase wale admin email se login karo.</p>
      <input className="field" type="email" placeholder="Admin email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className="field" type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} required />
      <button className="btn btn-solid">Moderator login</button>
      {msg && <p className="text-red-400 text-sm">{msg}</p>}
    </form>
  );
}

export default function Admin({ data, update, setData }) {
  const [ok, setOk] = useState(sessionStorage.getItem("adm") === "1");
  const [pw, setPw] = useState("");
  const [tl, setTl] = useState({ year: "", title: "", text: "", image: "" });
  const [cap, setCap] = useState("");
  const [busy, setBusy] = useState(false);

  if (!ok)
    return (
      <main className="min-h-screen grid place-items-center px-6">
        <form className="w-full max-w-sm space-y-4" onSubmit={(e) => { e.preventDefault(); if (pw === PASS) { sessionStorage.setItem("adm", "1"); setOk(true); } else alert("Wrong password"); }}>
          <h1 className="font-display text-4xl gold-text text-center">Family login</h1>
          <input type="password" className="field" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
          <button className="btn btn-solid w-full">Log in</button>
          <a href="#" className="block text-center text-sm text-bone/50">Back to memorial</a>
        </form>
      </main>
    );

  const addPhotos = async (files) => {
    setBusy(true);
    const items = [];
    for (const f of files) items.push({ id: uid(), src: await fileToDataUrl(f), caption: cap });
    update("gallery", (l) => [...l, ...items]);
    setCap(""); setBusy(false);
  };

  const backup = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
    a.download = "memorial-backup.json"; a.click();
  };
  const restore = async (f) => { try { setData({ ...data, ...JSON.parse(await f.text()) }); } catch { alert("Invalid backup file"); } };

  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-14">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl gold-text">Admin panel</h1>
        <a href="#" className="btn">View site</a>
      </div>

      <section className="space-y-4">
        <h2 className="font-display text-2xl">Add a memory to the timeline</h2>
        <p className="text-sm text-bone/50">Sirf wahi likhein jo parivar ko sach mein pata ho.</p>
        <div className="grid grid-cols-3 gap-4">
          <input className="field" placeholder="Year" value={tl.year} onChange={(e) => setTl({ ...tl, year: e.target.value })} />
          <input className="field col-span-2" placeholder="Title" value={tl.title} onChange={(e) => setTl({ ...tl, title: e.target.value })} />
        </div>
        <textarea className="field min-h-28" placeholder="Story (optional)" value={tl.text} onChange={(e) => setTl({ ...tl, text: e.target.value })} />
        <input type="file" accept="image/*" className="text-sm" onChange={async (e) => e.target.files[0] && setTl({ ...tl, image: await fileToDataUrl(e.target.files[0], 900) })} />
        <button className="btn btn-solid" onClick={() => { if (!tl.year || !tl.title) return alert("Year and title needed"); update("timeline", (l) => [...l, { id: uid(), ...tl }]); setTl({ year: "", title: "", text: "", image: "" }); }}>Add memory</button>
        <div className="space-y-2">{data.timeline.map((t) => <Row key={t.id} title={`${t.year}: ${t.title}`} sub={t.text} thumb={t.image} onDelete={() => update("timeline", (l) => l.filter((x) => x.id !== t.id))} />)}</div>
      </section>

      {hasBackend && (
        <section className="space-y-3 glass p-5">
          <h2 className="font-display text-2xl">Photos aur tributes (shared)</h2>
          <p className="text-sm text-bone/70">Ab photos aur tributes sabko dikhte hain aur visitors khud gallery se upload karte hain. Apni upload ki hui photo ya tribute visitor khud delete kar sakta hai. Kisi aur ki hatane ke liye neeche moderator login karo.</p>
          <ModeratorLogin />
        </section>
      )}
      {!hasBackend && (<>
      <section className="space-y-4">
        <h2 className="font-display text-2xl">Upload photos</h2>
        <input className="field" placeholder="Caption for these photos (optional)" value={cap} onChange={(e) => setCap(e.target.value)} />
        <input type="file" accept="image/*" multiple disabled={busy} className="text-sm" onChange={(e) => addPhotos([...e.target.files])} />
        {busy && <p className="text-gold text-sm">Uploading…</p>}
        <div className="space-y-2">{data.gallery.map((p) => <Row key={p.id} title={p.caption || "Photo"} thumb={p.src} onDelete={() => update("gallery", (l) => l.filter((x) => x.id !== p.id))} />)}</div>
      </section>

      </>)}
      <section className="space-y-4">
        <h2 className="font-display text-2xl">Tribute video</h2>
        <p className="text-sm text-bone/50">YouTube link ya direct .mp4 link paste karein.</p>
        <input className="field" placeholder="https://youtu.be/..." value={data.videoUrl} onChange={(e) => setData({ ...data, videoUrl: e.target.value })} />
      </section>

      {!hasBackend && (<>
      <section className="space-y-4">
        <h2 className="font-display text-2xl">Tributes</h2>
        <div className="space-y-2">{data.tributes.map((t) => <Row key={t.id} title={t.name} sub={t.text} onDelete={() => update("tributes", (l) => l.filter((x) => x.id !== t.id))} />)}</div>
      </section>

      </>)}
      <section className="space-y-4">
        <h2 className="font-display text-2xl">Backup</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <button className="btn" onClick={backup}>Download backup</button>
          <input type="file" accept="application/json" className="text-sm" onChange={(e) => e.target.files[0] && restore(e.target.files[0])} />
        </div>
      </section>
    </main>
  );
}
