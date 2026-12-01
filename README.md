# AI Reservoir & H₂S Risk Screening (Pertamina EP)

Aplikasi web modern untuk karakterisasi reservoir dari well logs dengan indikasi risiko gas beracun H₂S (Hydrogen Sulfide) untuk pengambilan keputusan pengeboran yang lebih aman (*safer drilling decisions*) di wilayah kerja **PT Pertamina EP**.

---

## 🛠️ Tech Stack

- **Frontend**:
  - **React 18 / 19** with **Vite**
  - **Tailwind CSS v3** (styling presisi sesuai template Pertamina EP)
  - **Lucide React** (modern iconography)
  - **Interactive SVG Vector Maps & Cross-Section** (Zoom, Pan, Layer Toggle, Hover Tooltips, Realtime Well Selection)
- **Backend**:
  - **Node.js** with **Express.js (ES Modules)**
  - RESTful API endpoints for Fields, Wells, Petrophysical Logs, Geological Cross-Sections, and AI Risk Prediction
  - CORS and Request Logger middleware

---

## 📂 Struktur Project

```
project individu/
├── client/                     # Frontend React (Vite + Tailwind CSS)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx                    # Navigasi & Logo Pertamina EP & Drilling Rig
│   │   │   ├── TopHeader.jsx                  # Header, Selector Lapangan & Dataset
│   │   │   ├── ReservoirMapCard.jsx           # Peta Reservoir Interaktif & Heatmap H₂S
│   │   │   ├── GeologicalCrossSectionCard.jsx # Penampang Geologi A - A' (Depth Axis)
│   │   │   ├── FieldSummaryCard.jsx           # Kartu KPI Luas Reservoir & Sumur Risiko H₂S
│   │   │   ├── SelectedWellCard.jsx           # Detail Sumur, Tab Log, & Rekomendasi K3
│   │   │   ├── WellAnalysisView.jsx           # Analisis komparatif semua sumur + Export CSV
│   │   │   ├── H2SScreeningView.jsx           # Simulator Prediksi AI Litofasies & H₂S
│   │   │   └── ReportView.jsx                 # Laporan Resmi Pertamina EP siap cetak/PDF
│   │   ├── services/
│   │   │   └── api.js                         # Service HTTP Client untuk fetch ke Express
│   │   ├── App.jsx                            # State management & Layout utama
│   │   ├── index.css                          # Tailwind CSS & custom scrollbar
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── vite.config.js                         # Proxy ke backend http://localhost:5000
│
├── server/                     # Backend API (Express.js)
│   ├── src/
│   │   ├── data/
│   │   │   └── wellsData.js                   # Dataset geologi lapangan Donggi, Senoro, Matindok
│   │   ├── routes/
│   │   │   └── api.js                         # REST Endpoints (/fields, /wells, /predict, dll.)
│   │   └── index.js                           # Entry point Express API Server
│   └── package.json
│
├── package.json                # Root package dengan script concurrently
└── README.md
```

---

## 🚀 Cara Menjalankan Aplikasi

Pastikan Node.js (v18+) sudah terinstall di komputer.

### 1. Jalankan Sekaligus (Frontend + Backend)
Dari folder utama (`project individu`):
```bash
npm run dev
```
Perintah ini akan menyalakan:
- **Backend API**: `http://localhost:5000`
- **Frontend React**: `http://localhost:3000`

Buka browser Anda di: **`http://localhost:3000`**

---

### 2. Atau Jalankan Secara Terpisah:

#### Jalankan Backend:
```bash
cd server
npm run dev
```
Server Express akan berjalan di port `5000`.

#### Jalankan Frontend:
```bash
cd client
npm run dev
```
Aplikasi React Vite akan berjalan di port `3000` dan otomatis terhubung ke Express API via proxy.

---

## 🌐 Endpoint REST API Backend (Express.js)

| Metode | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/api/fields` | Mengambil daftar lapangan (Donggi, Senoro, Matindok) beserta datasetnya |
| `GET` | `/api/wells?field=Donggi` | Mengambil daftar sumur, koordinat peta, status, dan tingkat risiko H₂S |
| `GET` | `/api/wells/:id` | Detail lengkap sumur tertentu termasuk log petrofisika (GR, RT, RHOB, NPHI, Prob) per kedalaman |
| `GET` | `/api/field-summary?field=Donggi` | Ringkasan KPI luas reservoir dan jumlah sumur risiko tinggi |
| `GET` | `/api/cross-section?field=Donggi` | Data geometri penampang geologi A - A' dan posisi sumur |
| `POST`| `/api/predict` | Simulasi AI klasifikasi litofasies dan screening risiko konsentrasi H₂S (ppm) |

---

## 🌟 Fitur Unggulan

1. **Peta Reservoir Interaktif**:
   - Heatmap potensi reservoir & H₂S risk zone.
   - Marker sumur interaktif (WW-01 s/d WW-05) dengan indikator warna risiko (Merah: Tinggi ≥1.000 ppm, Kuning: Sedang, Hijau: Rendah).
   - Klik marker sumur langsung memperbarui kartu detail, kurva log, dan garis penampang.
   - Zoom in/out, toggle layer heatmap, dan tooltips interaktif saat cursor diarahkan ke sumur.
2. **Penampang Geologi A - A'**:
   - Menampilkan perangkap antiklin (*anticlinal trap*) lapisan batupasir/karbonat reservoir dengan tudung serpih (*shale cap rock*).
   - Penetrasi sumur terhadap kedalaman (1.000 m – 2.000 m).
3. **Selected Well Detail**:
   - **Tab Overview**: Interval reservoir, litofasies utama, potensi reservoir, tingkat risiko H₂S, serta rekomendasi keselamatan pengeboran (spesifikasi tubular NACE MR0175, scavenger lumpur pemboran).
   - **Tab Log & Prediction**: Pembacaan log per interval kedalaman (GR, Resistivity, RHOB, Probabilitas AI).
   - **Tab H₂S Detail**: Barometer toksisitas gas beracun H₂S & panduan batas aman keselamatan kerja (OSHA / Pertamina HSE).
4. **Simulator Screening AI**:
   - Input parameter log pemboran dan suhu formasi untuk menguji inferensi model AI secara *real-time*.
5. **Cetak / Ekspor Laporan Resmi**:
   - Halaman laporan resmi berkop Pertamina EP dengan format siap cetak (Print / PDF) dan ekspor CSV.
