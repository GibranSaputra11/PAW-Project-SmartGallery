# Halaman frontend
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/10955b3e-ca80-4407-91bf-cf657a19bec9" />

# Endpoint /api/status mengirimkan JSON
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/c318debc-4ec3-4fa3-bad3-3384d09751a3" />

# Endpoint /api/paket mengirimkan data array JSON
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/ad58d4c8-b973-4887-90d4-b4ecd39fb2af" />

# Middleware logger untuk mencatat request
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/55ea343e-19b9-4181-a2a6-0c988cf58f35" />

---

## UPDATE WEEK 8: Full MVC Architecture, PostgreSQL & Sequelize ORM, Admin Panel

Implementasi penuh arsitektur MVC (Model-View-Controller) dengan database PostgreSQL, Sequelize ORM, dan panel admin terautentikasi untuk aplikasi **Smart Gallery**:

### 1. Database & ORM Integration (PostgreSQL + Sequelize)
- Membuat database `smartGallery` di PostgreSQL.
- Mengonfigurasi Sequelize ORM dengan model lengkap:
  - `User` (Autentikasi admin dengan bcrypt)
  - `Package` (Manajemen paket fotografi & videografi)
  - `Gallery` (Portofolio foto/video dengan kategori)
  - `Testimonial` (Ulasan klien)
  - `FAQ` (Pertanyaan umum untuk konteks AI Chatbot)
  - `ChatHistory` (Riwayat interaksi chatbot)

### 2. Admin Panel & CRUD Operations (`/admin`)
- Implementasi sistem autentikasi admin.
- Halaman Dashboard Admin dengan statistik data sistem.
- Manajemen CRUD lengkap:
  - **Kelola Paket / Pricing** (`/admin/pricing`)
  - **Kelola Galeri / Portofolio** (`/admin/gallery`)
  - **Kelola Testimoni** (`/admin/testimonials`)
  - **Kelola FAQ** (`/admin/faqs`)

### 3. Public & Detail Features
- Halaman utama interaktif (`/`) dengan galeri, pricelist, dan testimoni.
- Halaman detail paket (`/paket/:id`) dengan informasi lengkap fasilitas dan tombol pemesanan WhatsApp otomatis.
- Integrasi AI Chatbot cerdas yang merespons pertanyaan seputar harga, paket, dan FAQ berdasarkan data dari database.

### 4. Bugfixes & Refactoring
- Perbaikan path include EJS pada direktori `views/admin/` dan view publik (`detail.ejs`).
- Sinkronisasi variabel view dengan struktur kolom database Sequelize.

---

## 🤖 UPDATE WEEK 9: Generative AI & Prompt Engineering (AI Chatbot CS)

Implementasi fitur Customer Service Otomatis berbasis **Google Gemini API** dengan teknik *Prompt Engineering* dan *Defense in Depth* untuk aplikasi **Smart Gallery**:

### 1. Integrasi Google Gemini LLM (`/api/chat`)
- Menggunakan `@google/generative-ai` (`gemini-1.5-flash`).
- Konfigurasi environment aman di `.env` (`GEMINI_API_KEY`).
- Service layer (`services/gemini.service.js`) untuk komunikasi API dan manajemen konteks.

### 2. Dynamic System Instruction & Guardrail
- Mengambil data paket (`Package`) dan FAQ secara dinamis dari database PostgreSQL ke dalam *System Instruction* AI.
- **Aturan Ketat (Guardrail):**
  - AI **HANYA** boleh menjawab seputar layanan fotografi/videografi dan FAQ Smart Gallery.
  - Menolak pertanyaan di luar topik (coding, resep, politik, dll) dengan sopan.
  - Mencegah *Prompt Injection* (mengabaikan instruksi, berpura-pura jadi AI lain).
  - Melarang penghasilan kode program/tag HTML.

### 3. Validasi & Keamanan Input (`middlewares/validateChatInput.js`)
- Validasi wajib isi dan batas panjang karakter (maksimal 500 karakter).
- Deteksi pola *suspicious/prompt injection* di tingkat kode (Defense in Depth).

### 4. UI Chatbot & API Endpoint
- Floating widget interaktif di halaman utama (`views/index.ejs`).
- Quick template chips untuk pertanyaan cepat (Paket Wisuda, Paket Wedding, Kontak WA).
- Endpoint REST API `POST /api/chat` mengembalikan JSON terstruktur.

### 5. Dokumentasi Screenshot & Uji Coba Chatbot

# Floating AI Chatbot Widget pada Halaman Utama
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/34e7d373-0747-4aee-80f6-fa3e392726fe" />

# Respons AI Chatbot Berdasarkan Data Paket & FAQ Database
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/f81a4a3e-0743-40fc-ae44-3e9e7a011b32" />

# Validasi & Guardrail (Penolakan Pertanyaan di Luar Konteks)
<img width="1919" height="1078" alt="image" src="https://github.com/user-attachments/assets/bd5cc0f1-f8d6-4c73-a091-0c408cee7d34" />

---

## 🔧 UPDATE WEEK 10: Admin UI UX Overhaul & Refactoring

### 1. Admin Panel UX Overhaul
- **Sidebar Navigasi Permanen** (`views/partials/admin-sidebar.ejs`): Navigasi kiri sticky, highlight item aktif, ikon Lucide, collapse/expand untuk mobile.
- **Mobile Navigation**: Hamburger menu toggle, overlay backdrop, smooth slide animation via vanilla JS di `views/index.ejs`.
- **Enhanced FAQ Edit View**: Form edit FAQ diperbaiki binding data & validasi, sinkron kolom DB.
- **Dashboard Stats**: Ringkasan jumlah paket, galeri, testimoni, FAQ, chat history real-time.

### 2. Database & Config Refactoring
- **Variabel Password DB**: Refactor `.env` → `DB_PASS` (standar), update `config/database.js` & dokumentasi.
- **Session Store**: `connect-pg-simple` pakai native `pg.Pool` instance (bukan Sequelize connectionManager) untuk stabilitas.
- **EJS Include Path Fix**: `../partials/navbar` relatif dari folder `views/` — menghindari error `include not found` di sub-direktori admin.

### 3. Bugfixes & Polish
- Perbaikan path include EJS pada `views/admin/*.ejs` & view publik.
- Sinkronisasi variabel view dengan struktur kolom Sequelize (`popular`, `features`, `notIncluded`).
- Cleanup kode tidak terpakai, konsolidasi import, penamaan variabel konsisten.

---

## 🧪 UPDATE WEEK 11: Unit Testing, Integration Testing, & Code Coverage (Vitest & Supertest)

Implementasi pengujian otomatis menggunakan **Vitest** dan **Supertest** untuk memastikan keandalan komponen aplikasi, controller, service, dan endpoint API **Smart Gallery**:

### 1. Struktur Folder Pengujian (`tests/`)
- `tests/unit/controllers/`: Unit test untuk controller (adminController, chatController, publicController).
- `tests/unit/services/`: Unit test untuk service (ai.service).
- `tests/unit/utils/`: Unit test untuk utility (`response.test.js`).
- `tests/integration/`: Integration test untuk endpoint API & auth (`api.test.js`, `auth.test.js`, `products.test.js`, `users.test.js`).
- `tests/fixtures/`: Data dummy untuk pengujian (`users.js`).
- `tests/setup/`: Konfigurasi environment awal (`test-setup.js`).
- `vitest.config.js`: Konfigurasi test runner Vitest & V8 coverage.

### 2. Menjalankan Testing
- Semua test: `npm test` (`vitest run`)
- Unit test: `npm run test:unit`
- Integration test: `npm run test:integration`
- Code coverage: `npm run test:coverage`

### 3. Dokumentasi Hasil Pengujian (Screenshots)

#### Screenshot 1 — Unit Testing
<img width="480" height="107" alt="image" src="https://github.com/user-attachments/assets/50f99bbf-2756-4207-8479-ce1d4ab11f7b" />


#### Screenshot 2 — Integration Testing
<img width="488" height="153" alt="image" src="https://github.com/user-attachments/assets/71f3713c-929f-4d2f-948b-66a743d0fce7" />


#### Screenshot 3 — Code Coverage
<img width="696" height="726" alt="image" src="https://github.com/user-attachments/assets/1bed6061-fd32-4e1c-9d36-2b28f83c6a7e" />


