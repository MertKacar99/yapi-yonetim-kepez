"use client";

import { useState } from "react";

type Firma = {
  id: number;
  ad: string;
  bolge: string[];
  telefon: string[];
  website?: string;
  email?: string;
  adres: string;
};

const firmalar: Firma[] = [
  {
    id: 1,
    ad: "Akal Yönetim",
    bolge: ["Muratpaşa", "Konyaaltı", "Kepez"],
    telefon: ["05322937378", "05449013141"],
    website: "https://antalyaapartmanyonetimi.com",
    email: "info@antalyaapartmanyonetimi.com",
    adres: "Altındağ Mah. Teomanpaşa Cad. No:42E, Muratpaşa / Antalya",
  },
  {
    id: 2,
    ad: "Antalya Site Yönetim – ATA GROUP",
    bolge: ["Konyaaltı", "Muratpaşa"],
    telefon: ["05465470736", "08504446390"],
    website: "https://antalyasiteyonetim.com",
    email: "info@antalyasiteyonetim.com",
    adres: "Liman Mah. Boğaçayı Cd. Ender Apt. No:44/1, Konyaaltı / Antalya",
  },
  {
    id: 3,
    ad: "Reaps Profesyonel Site Yönetimi",
    bolge: ["Muratpaşa", "Konyaaltı", "Kepez"],
    telefon: ["05010626296"],
    website: "https://reapsyonetim.com",
    adres: "Etiler Mah. Evliya Çelebi Cad. No:15/7, Muratpaşa / Antalya",
  },
  {
    id: 4,
    ad: "Konyaaltı Yönetim",
    bolge: ["Konyaaltı", "Muratpaşa"],
    telefon: ["05516335635"],
    website: "https://konyaaltiyonetim.com",
    email: "konyaaltiyonetim@gmail.com",
    adres: "Çağlayan Mah. 2004. Sk. No:11/1, Lara, Muratpaşa / Antalya",
  },
  {
    id: 5,
    ad: "APSAY – Antalya Profesyonel Site ve Apartman Yönetimi",
    bolge: ["Muratpaşa", "Kepez"],
    telefon: ["05054514151"],
    website: "https://apsay.net",
    adres: "Meydan Kavağı Mah. Emiroğlu Apt. No:2/17, Avni Tolunay Cd., Muratpaşa / Antalya",
  },
  {
    id: 6,
    ad: "Global Bina Tesis Yönetimi",
    bolge: ["Konyaaltı"],
    telefon: ["02429664990", "05537178078", "05538088163"],
    website: "https://globalyonetim.com",
    email: "info@globalyonetim.com",
    adres: "Hurma Mah. 246. Sok. Comfort Residence B Blok K.1 D.4, Konyaaltı / Antalya",
  },
  {
    id: 7,
    ad: "Okçu® Apartman Yönetimi",
    bolge: ["Konyaaltı", "Muratpaşa"],
    telefon: ["05071176765"],
    website: "https://antalyaapartmanyonetimi.net",
    email: "info@antalyaapartmanyonetimi.net",
    adres: "Öğretmenevleri Mah. 900. Sk. Zeynel Şahin İş Mrk. K:2 D:6, Konyaaltı / Antalya",
  },
  {
    id: 8,
    ad: "ERT Profesyonel Apartman ve Site Yönetimi",
    bolge: ["Konyaaltı", "Muratpaşa", "Kepez"],
    telefon: ["05368681180"],
    adres: "Antalya",
  },
  {
    id: 9,
    ad: "Palmiye Yönetim",
    bolge: ["Muratpaşa"],
    telefon: ["02422370000"],
    website: "https://palmiyeyonetim.com",
    adres: "Meltem Mah. 2. Cad. No:6/A, Muratpaşa / Antalya",
  },
  {
    id: 10,
    ad: "Akel Bina Yönetimi",
    bolge: ["Muratpaşa", "Konyaaltı", "Kepez"],
    telefon: ["05377100656"],
    website: "https://akelbinayonetimi.com",
    adres: "Antalya (Türkiye geneli hizmet)",
  },
  {
    id: 11,
    ad: "REO Site ve Apartman Yönetimi",
    bolge: ["Konyaaltı"],
    telefon: ["05359236972", "02426062205"],
    website: "https://www.reo.org.tr",
    email: "dm@reo.org.tr",
    adres: "Öğretmenevleri Mah. 910. Sk. No:11, Konyaaltı / Antalya",
  },
  {
    id: 12,
    ad: "ADEL Gayrimenkul & Site Yönetimi",
    bolge: ["Muratpaşa"],
    telefon: ["05060661542"],
    adres: "Yıldız Cd. Akkaştan Apt. No:27/1, Muratpaşa / Antalya",
  },
  {
    id: 13,
    ad: "Anakent Sitesi Yönetimi",
    bolge: ["Muratpaşa"],
    telefon: ["02422370024"],
    adres: "Meltem Mah. Dumlupınar Blv. No:9/A, Muratpaşa / Antalya",
  },
  {
    id: 14,
    ad: "Akdeniz Apartman ve Site Yönetimi",
    bolge: ["Konyaaltı"],
    telefon: [],
    website: "http://akdenizapartmanyonetimi.com",
    adres: "Toros Mah. 805. Sk. No:18/7, Konyaaltı / Antalya",
  },
  {
    id: 15,
    ad: "BRK Profesyonel Apartman ve Site Yönetimi",
    bolge: ["Konyaaltı"],
    telefon: ["05056637873"],
    website: "https://www.brkyonetim.com.tr",
    email: "info@brkyonetim.com.tr",
    adres: "Arapsuyu Mah. 607. Sk. Şen Apt. No:14/C, Konyaaltı / Antalya",
  },
];

const bolgeler = ["Tümü", "Kepez", "Muratpaşa", "Konyaaltı"] as const;

const bolgeRenk: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  Kepez: { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200", dot: "bg-sky-500" },
  Muratpaşa: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  Konyaaltı: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-500" },
};

function cardBarClass(bolge: string[]): string {
  const hK = bolge.includes("Kepez");
  const hM = bolge.includes("Muratpaşa");
  const hKo = bolge.includes("Konyaaltı");
  if (hK && hM && hKo) return "bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400";
  if (hM && hKo) return "bg-gradient-to-r from-emerald-400 to-amber-400";
  if (hK && hM) return "bg-gradient-to-r from-sky-400 to-emerald-400";
  if (hK && hKo) return "bg-gradient-to-r from-sky-400 to-amber-400";
  if (hK) return "bg-sky-400";
  if (hM) return "bg-emerald-400";
  return "bg-amber-400";
}

const bolgeFiltreBg: Record<string, string> = {
  Kepez: "bg-sky-600",
  Muratpaşa: "bg-emerald-600",
  Konyaaltı: "bg-amber-500",
  Tümü: "bg-indigo-600",
};

function formatTelefon(tel: string): string {
  const t = tel.replace(/\D/g, "");
  if (t.startsWith("0850") && t.length === 11) return `0850 ${t.slice(4, 7)} ${t.slice(7, 9)} ${t.slice(9)}`;
  if (t.startsWith("0242") && t.length === 11) return `(0242) ${t.slice(4, 7)} ${t.slice(7, 9)} ${t.slice(9)}`;
  if (t.length === 11 && t.startsWith("0")) return `(${t.slice(0, 4)}) ${t.slice(4, 7)} ${t.slice(7, 9)} ${t.slice(9)}`;
  return tel;
}

function pdfIndir(liste: Firma[]) {
  const tarih = new Date().toLocaleDateString("tr-TR");

  const satirlar = liste
    .map(
      (f, i) => `
      <tr>
        <td class="num">${i + 1}</td>
        <td class="name">${f.ad}</td>
        <td>${f.bolge.join(", ")}</td>
        <td class="tel">${f.telefon.map(formatTelefon).join("<br>") || "—"}</td>
        <td class="addr">${f.adres}</td>
        <td class="web">${f.website ? `<a href="${f.website}">${f.website.replace(/^https?:\/\//, "")}</a>` : "—"}</td>
        <td class="mail">${f.email ?? "—"}</td>
      </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Antalya Yapı Yönetim Firmaları</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 9pt; color: #1e293b; background: #fff; }
    .header { background: #4338ca; color: #fff; padding: 10px 14px 8px; }
    .header h1 { font-size: 14pt; font-weight: 800; letter-spacing: -0.3px; }
    .header p  { font-size: 8pt; color: #c7d2fe; margin-top: 2px; }
    .header .meta { font-size: 8pt; color: #a5b4fc; }
    table { width: 100%; border-collapse: collapse; margin-top: 0; }
    th { background: #4338ca; color: #fff; text-align: left; padding: 6px 7px; font-size: 8pt; font-weight: 700; white-space: nowrap; }
    td { padding: 5px 7px; border-bottom: 1px solid #e2e8f0; vertical-align: top; font-size: 8.5pt; line-height: 1.35; }
    tr:nth-child(even) td { background: #f8fafc; }
    td.num  { text-align: center; color: #94a3b8; width: 22px; }
    td.name { font-weight: 600; color: #1e293b; }
    td.tel  { color: #059669; font-weight: 600; white-space: nowrap; }
    td.web  { color: #4338ca; font-size: 7.5pt; }
    td.web a { color: #4338ca; text-decoration: none; }
    td.mail { color: #64748b; font-size: 7.5pt; word-break: break-all; }
    td.addr { font-size: 7.5pt; color: #475569; }
    .footer { text-align: center; color: #94a3b8; font-size: 7pt; padding: 10px 0 4px; border-top: 1px solid #e2e8f0; margin-top: 8px; }
    @media print {
      @page { size: A4 landscape; margin: 10mm 12mm; }
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Antalya Yapı Yönetim Firmaları</h1>
    <p>Kepez &nbsp;·&nbsp; Muratpaşa &nbsp;·&nbsp; Konyaaltı &nbsp;&nbsp;—&nbsp;&nbsp; <span class="meta">Güncelleme: ${tarih} &nbsp;|&nbsp; Toplam: ${liste.length} firma</span></p>
  </div>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Firma Adı</th>
        <th>Bölge</th>
        <th>Telefon</th>
        <th>Adres</th>
        <th>Website</th>
        <th>E-posta</th>
      </tr>
    </thead>
    <tbody>${satirlar}</tbody>
  </table>
  <div class="footer">Veriler kamuya açık kaynaklardan derlenmiştir &middot; ${new Date().getFullYear()} &middot; Antalya Yapı Yönetim Rehberi</div>
  <script>window.onload = function(){ window.print(); };<\/script>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, "_blank");
  if (win) win.addEventListener("afterprint", () => URL.revokeObjectURL(url));
}

export default function Home() {
  const [aktifBolge, setAktifBolge] = useState<string>("Tümü");

  const filtrelenmis =
    aktifBolge === "Tümü"
      ? firmalar
      : firmalar.filter((f) => f.bolge.includes(aktifBolge));

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-500 text-white">
        <div className="max-w-6xl mx-auto px-4 pt-8 pb-10">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
            <div>
              <span className="inline-block bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3 tracking-wide">
                Güncel Rehber · {new Date().getFullYear()}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Antalya Yapı Yönetim<br className="sm:hidden" /> Firmaları
              </h1>
              <p className="mt-2 text-indigo-200 text-sm sm:text-base max-w-md">
                Kepez · Muratpaşa · Konyaaltı bölgelerinde hizmet veren{" "}
                <span className="font-bold text-white">{firmalar.length} firma</span> listelenmektedir.
              </p>
            </div>

            {/* PDF İndir Butonu */}
            <button
              onClick={() => pdfIndir(filtrelenmis)}
              className="group inline-flex items-center gap-2.5 bg-white text-indigo-700 hover:bg-indigo-50 active:scale-95 font-bold px-5 py-3 rounded-2xl shadow-xl shadow-indigo-900/20 transition-all duration-150 text-sm whitespace-nowrap self-start sm:self-center cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 group-hover:translate-y-0.5 transition-transform"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
              >
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              PDF Olarak İndir
              <span className="bg-indigo-100 text-indigo-600 text-xs font-bold px-1.5 py-0.5 rounded-md">
                {filtrelenmis.length}
              </span>
            </button>
          </div>

          {/* Bölge İstatistik Kartları */}
          <div className="mt-7 grid grid-cols-3 gap-3">
            {(["Kepez", "Muratpaşa", "Konyaaltı"] as const).map((b) => {
              const count = firmalar.filter((f) => f.bolge.includes(b)).length;
              return (
                <button
                  key={b}
                  onClick={() => setAktifBolge(b)}
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-3 text-center border border-white/15 transition-all duration-150 cursor-pointer"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold">{count}</div>
                  <div className="text-xs text-indigo-200 mt-0.5 font-medium">{b}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Filtre Şeridi */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {bolgeler.map((b) => {
            const isActive = aktifBolge === b;
            const activeBg = bolgeFiltreBg[b] ?? "bg-indigo-600";
            return (
              <button
                key={b}
                onClick={() => setAktifBolge(b)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? `${activeBg} text-white border-transparent shadow-md`
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:shadow-sm"
                }`}
              >
                {b !== "Tümü" && (
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${isActive ? "bg-white/70" : bolgeRenk[b]?.dot}`} />
                )}
                {b}
                {b !== "Tümü" && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}`}>
                    {firmalar.filter((f) => f.bolge.includes(b)).length}
                  </span>
                )}
              </button>
            );
          })}
          <span className="ml-auto text-xs text-slate-400 font-medium">
            {filtrelenmis.length} firma gösteriliyor
          </span>
        </div>

        {/* Firma Kartları */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtrelenmis.map((firma, idx) => (
            <div
              key={firma.id}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 overflow-hidden flex flex-col"
            >
              {/* Üst Renk Şerit */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${cardBarClass(firma.bolge)}`} />

              <div className="p-5 flex flex-col gap-3.5 flex-1">
                {/* Numara + Başlık */}
                <div>
                  <span className="text-xs font-bold text-slate-300 tabular-nums">
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-0.5 text-sm font-bold text-slate-800 leading-snug group-hover:text-indigo-700 transition-colors">
                    {firma.ad}
                  </h2>
                </div>

                {/* Bölge Etiketleri */}
                <div className="flex flex-wrap gap-1.5">
                  {firma.bolge.map((b) => {
                    const r = bolgeRenk[b] ?? { bg: "bg-slate-100", text: "text-slate-600", border: "border-slate-200", dot: "bg-slate-400" };
                    return (
                      <span key={b} className={`inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full font-semibold border ${r.bg} ${r.text} ${r.border}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${r.dot}`} />
                        {b}
                      </span>
                    );
                  })}
                </div>

                {/* Adres */}
                <div className="flex items-start gap-2 text-slate-500 text-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="leading-relaxed">{firma.adres}</span>
                </div>

                {/* Telefon Butonları */}
                {firma.telefon.length > 0 && (
                  <div className="flex flex-col gap-2 mt-auto">
                    {firma.telefon.map((tel) => (
                      <a
                        key={tel}
                        href={`tel:${tel}`}
                        className="flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-150 shadow-sm shadow-emerald-200/60"
                      >
                        <span className="bg-white/20 rounded-lg p-1 flex-shrink-0">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
                          </svg>
                        </span>
                        {formatTelefon(tel)}
                      </a>
                    ))}
                  </div>
                )}

                {/* Website + Email */}
                {(firma.website || firma.email) && (
                  <div className="flex flex-col gap-1.5 pt-3 border-t border-slate-50">
                    {firma.website && (
                      <a href={firma.website} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-indigo-500 hover:text-indigo-700 text-xs font-medium transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                          <path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
                        </svg>
                        <span className="hover:underline truncate">{firma.website.replace(/^https?:\/\//, "")}</span>
                      </a>
                    )}
                    {firma.email && (
                      <a href={`mailto:${firma.email}`}
                        className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-600 text-xs transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                        </svg>
                        <span className="truncate">{firma.email}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtrelenmis.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto mb-3 text-slate-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <p className="font-medium">Bu bölge için kayıtlı firma bulunamadı.</p>
          </div>
        )}

        <footer className="mt-14 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">
            Veriler kamuya açık kaynaklardan derlenmiştir &middot; {new Date().getFullYear()} &middot; Antalya Yapı Yönetim Rehberi
          </p>
          <p className="text-xs text-slate-300 mt-1">
            Firmalar; Kepez, Muratpaşa ve Konyaaltı bölgelerinde aktif olarak hizmet vermektedir.
          </p>
        </footer>
      </div>
    </main>
  );
}
