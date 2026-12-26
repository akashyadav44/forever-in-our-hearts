import { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

// Live link: .env ka VITE_SITE_URL tabhi use hoga jab wo asli https link ho. Warna jis address par site khuli hai wahi.
const ENV_URL = import.meta.env.VITE_SITE_URL || "";
const URL_ = /^https?:\/\//.test(ENV_URL) && !ENV_URL.includes("your-live-site") ? ENV_URL : window.location.origin;
const IS_LOCAL = /localhost|127\.0\.0\.1|192\.168\./.test(URL_);

export default function QRCard() {
  const ref = useRef(null);
  const download = () => {
    const a = document.createElement("a");
    a.href = ref.current.querySelector("canvas").toDataURL("image/png");
    a.download = "subedar-singh-yadav-qr.png";
    a.click();
  };
  return (
    <section id="qr" className="px-6 py-28">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl md:text-5xl gold-text">Scan to remember</h2>
        <p className="mt-3 text-bone/60 max-w-md mx-auto">Print this card and keep it with the family, or share it at gatherings.</p>
      </div>
      <div ref={ref} className="print-card mx-auto w-[300px] bg-night border-2 border-gold p-6 text-center shadow-[0_0_50px_rgba(212,175,55,.3)]">
        <p className="font-display italic text-gold text-lg">Forever in Our Hearts</p>
        <p className="font-display text-2xl mt-1">Subedar Singh Yadav</p>
        <div className="my-5 mx-auto w-fit bg-white p-2">
          <QRCodeCanvas value={URL_} size={512} level="M" marginSize={4} bgColor="#ffffff" fgColor="#000000" style={{ width: 200, height: 200, display: "block" }} />
        </div>
        <p className="text-xs text-bone/60">Scan with your phone camera</p>
      </div>
      <div className="mt-10 flex flex-wrap gap-4 justify-center">
        <button className="btn" onClick={download}>Download QR (PNG)</button>
        <button className="btn btn-solid" onClick={() => window.print()}>Print card</button>
      </div>
      <p className="mt-6 text-center text-sm text-bone/60 break-all">This QR opens: {URL_}</p>
      {IS_LOCAL && <p className="mt-2 text-center text-sm text-red-400">This link only works on your own computer. Open the live site and download the QR from there.</p>}
    </section>
  );
}
