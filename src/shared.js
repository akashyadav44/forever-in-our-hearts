import { createClient } from "@supabase/supabase-js";
import { fileToBlob, uid } from "./store.js";

// .env / Vercel mein VITE_SUPABASE_URL aur VITE_SUPABASE_ANON_KEY hon to photos aur tributes sabko dikhte hain.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const sb = url && key ? createClient(url, key) : null;
export const hasBackend = !!sb;

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : uid() + uid() + uid());
const publicUrl = (path) => sb.storage.from("gallery").getPublicUrl(path).data.publicUrl;
const mapPhoto = (r) => ({
  id: r.id,
  src: publicUrl(r.path),
  caption: [r.caption, r.uploader && `by ${r.uploader}`].filter(Boolean).join(" · "),
  path: r.path,
  owner: r.owner ?? null,
});

// Har visitor ko chhupa hua guest account milta hai, taaki wo sirf apni upload ki hui cheez delete kar sake.
export async function initAuth() {
  const { data } = await sb.auth.getSession();
  if (data.session) return data.session.user;
  const { data: d, error } = await sb.auth.signInAnonymously();
  return error ? null : d.user;
}
export const onAuth = (cb) => sb.auth.onAuthStateChange((_e, session) => cb(session?.user ?? null));
export const signIn = (email, password) => sb.auth.signInWithPassword({ email, password });
export const signOut = () => sb.auth.signOut();
const myId = async () => (await sb.auth.getSession()).data.session?.user.id ?? null;

export async function fetchTributes() {
  const { data, error } = await sb.from("tributes").select("id,name,relation,text,created_at,owner")
    .eq("approved", true).order("created_at", { ascending: false }).limit(300);
  if (error) throw error;
  return data.map((t) => ({ ...t, date: t.created_at }));
}

export async function addTribute(t) {
  const row = { id: newId(), name: t.name.trim().slice(0, 80), relation: (t.relation || "").trim().slice(0, 80), text: t.text.trim().slice(0, 1500) };
  const { error } = await sb.from("tributes").insert(row);
  if (error) throw error;
  return { ...row, owner: await myId(), date: new Date().toISOString() };
}

export async function fetchPhotos() {
  const { data, error } = await sb.from("photos").select("id,path,caption,uploader,owner")
    .eq("approved", true).order("created_at", { ascending: false }).limit(300);
  if (error) throw error;
  return data.map(mapPhoto);
}

export async function uploadPhoto(file, caption = "", uploader = "") {
  const blob = await fileToBlob(file);
  const path = `${newId()}.jpg`;
  const up = await sb.storage.from("gallery").upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
  if (up.error) throw up.error;
  const row = { id: newId(), path, caption: caption.trim().slice(0, 200), uploader: uploader.trim().slice(0, 80) };
  const { error } = await sb.from("photos").insert(row);
  if (error) throw error;
  return mapPhoto({ ...row, owner: await myId() });
}

export async function deletePhoto(p) {
  const { data, error } = await sb.from("photos").delete().eq("id", p.id).select("id");
  if (error) throw error;
  if (!data?.length) throw new Error("not allowed");
  await sb.storage.from("gallery").remove([p.path]).catch(() => {});
}

export async function deleteTribute(t) {
  const { data, error } = await sb.from("tributes").delete().eq("id", t.id).select("id");
  if (error) throw error;
  if (!data?.length) throw new Error("not allowed");
}
