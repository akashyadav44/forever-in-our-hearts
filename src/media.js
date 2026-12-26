// Ye photos site ke saath deploy hoti hain, isliye sabko dikhti hain.
// Nayi photo: file ko public/gallery/ mein rakho aur yahan ek line jod do.
export const GALLERY = [
  { id: "g1", src: "/gallery/dadaji-1.jpeg", caption: "Dadaji" },
  { id: "g2", src: "/gallery/dadaji-2.jpeg", caption: "Dadaji" },
  { id: "g3", src: "/gallery/dadaji-3.jpeg", caption: "Dadaji" },
];
export const MEMORY_VIDEO = { src: "/video/memory.mp4", poster: "/video/memory-poster.jpg" };

// Tribute film (admin panel mein link na ho to ye video chalega)
export const TRIBUTE_FILM = { src: "/video/tribute.mp4", poster: "/video/tribute-poster.jpg" };

// ---- Ghar ka location ----
// Exact ghar ke liye: Google Maps app mein ghar par long-press karo, jo coordinates aayein
// (jaise 24.6123, 83.5321) unhe neeche lat aur lng mein daal do. Tab map seedha ghar par khulega.
export const HOME = {
  lat: null,
  lng: null,
  query: "Nati, Kaithi, Sonhan, Kaimur, Bihar 821109, India",
};
export const mapTarget = () => (HOME.lat && HOME.lng ? `${HOME.lat},${HOME.lng}` : encodeURIComponent(HOME.query));

// ---- Life journey (sirf wahi jo parivar ne bataya) ----
// year = jo label dikhana hai, order = kis kram mein dikhana hai
export const TIMELINE = [
  { id: "t1", order: 1950, year: "1950", title: "Born", text: "Subedar Singh Yadav was born on 1 January 1950." },
  { id: "t2", order: 1951, year: "Childhood", title: "Growing up in the village", text: "He spent his childhood in the village." },
  { id: "t3", order: 2000, year: "His nature", title: "No hate, only positivity", text: "He never wanted to hate anyone. He always stayed positive." },
  { id: "t4", order: 2001, year: "His words", title: "“Be positive.”", text: "“Be positive. God is always here to help us.” He said this all the time." },
  { id: "t5", order: 2002, year: "His lesson", title: "Live well, wherever you are", text: "His message to the family: wherever you live, live well." },
  { id: "t6", order: 2003, year: "With him", title: "Every day was memorable", text: "Every single day spent with him was a memory worth keeping." },
  { id: "t7", order: 2026, year: "2026", title: "Forever in our hearts", text: "He left us on 16 December 2026, and lives on in all of us." },
];
