import { useEffect, useState } from "react";

const KEY = "memorial-subedar-v1";
const empty = { timeline: [], gallery: [], tributes: [], videoUrl: "" };

// Data abhi browser ke localStorage mein save hota hai (neeche reply mein batata hoon kaise shared banayein)
export function useStore() {
  const [data, setData] = useState(() => {
    try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch { return empty; }
  });
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch { alert("Storage full ho gaya. Chhoti photos use karein ya backup download karke purani hata dein."); }
  }, [data]);
  const update = (key, fn) => setData((d) => ({ ...d, [key]: fn(d[key]) }));
  return { data, update, setData };
}

export const uid = () => Math.random().toString(36).slice(2, 10);

// Photo ko chhota karke (max 1400px) save karte hain taaki storage na bhare
export function fileToDataUrl(file, max = 1400) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = img.width * r; c.height = img.height * r;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = reject;
    img.src = url;
  });
}

// Upload ke liye: photo ko chhota karke JPEG file (Blob) banata hai
export function fileToBlob(file, max = 1400) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = img.width * r; c.height = img.height * r;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob((b) => (b ? resolve(b) : reject(new Error("blob failed"))), "image/jpeg", 0.82);
    };
    img.onerror = reject;
    img.src = url;
  });
}
