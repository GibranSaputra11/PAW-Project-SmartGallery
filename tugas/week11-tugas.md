# Laporan Hasil Praktikum Week 11 — Unit Testing, Integration Testing, & Code Coverage

## Identitas
- **Mata Kuliah:** Pemrograman Aplikasi Web (PAW)
- **Minggu ke:** 11
- **Topik:** Unit Testing, Integration Testing, dan Code Coverage (Vitest & Supertest)

---

## 1. Unit Testing
Unit test diuji menggunakan Vitest pada komponen controller, service, dan utility.

### Screenshot 1 — Unit Testing


**Penjelasan:** 5 file test unit, total 6 test cases passed. Mencakup utility `sendResponse`, controller (admin, public, chat), dan service AI. Provider AI terdeteksi OpenRouter dengan model Nemotron 3.5 Super VL.

---

## 2. Integration Testing
Integration test diuji menggunakan Supertest dan Vitest untuk menguji interaksi endpoint API dan routing aplikasi.

### Screenshot 2 — Integration Testing


**Penjelasan:** 4 file test integration, total 6 test cases passed. Menguji routing auth (login), users (dashboard admin), API status & packages, serta halaman products publik.

---

## 3. Code Coverage
Pengukuran *code coverage* dijalankan menggunakan Vitest coverage V8 (`npm run test:coverage`).

### Screenshot 3 — Code Coverage


**Penjelasan:** Coverage keseluruhan 35.64% Statements, 16.77% Branches, 12.3% Functions, 36% Lines. Model & routes coverage 100% (menggunakan integration test). Controller coverage rendah karena unit test hanya memverifikasi export fungsi tanpa menjalankan logic internal. Service AI coverage rendah karena memerlukan mocking API eksternal.
