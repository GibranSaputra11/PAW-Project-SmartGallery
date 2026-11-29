# Laporan Hasil Praktikum Week 11 — Unit Testing, Integration Testing, & Code Coverage

## Identitas
- **Mata Kuliah:** Pemrograman Aplikasi Web (PAW)
- **Minggu ke:** 11
- **Topik:** Unit Testing, Integration Testing, dan Code Coverage (Vitest & Supertest)

---

## 1. Unit Testing
Unit test diuji menggunakan Vitest pada komponen controller, service, dan utility.

### Screenshot 1 — Unit Testing
<img width="475" height="515" alt="image" src="https://github.com/user-attachments/assets/1868aef8-1b51-4aaa-a28c-9397a26e1702" />


**Penjelasan:** 5 file test unit, total 6 test cases passed. Mencakup utility `sendResponse`, controller (admin, public, chat), dan service AI. Provider AI terdeteksi OpenRouter dengan model Nemotron 3.5 Super VL.

---

## 2. Integration Testing
Integration test diuji menggunakan Supertest dan Vitest untuk menguji interaksi endpoint API dan routing aplikasi.

### Screenshot 2 — Integration Testing
<img width="479" height="150" alt="image" src="https://github.com/user-attachments/assets/6450b893-a6dc-475c-b15b-1cc028a95e35" />


**Penjelasan:** 4 file test integration, total 6 test cases passed. Menguji routing auth (login), users (dashboard admin), API status & packages, serta halaman products publik.

---

## 3. Code Coverage
Pengukuran *code coverage* dijalankan menggunakan Vitest coverage V8 (`npm run test:coverage`).

### Screenshot 3 — Code Coverage
<img width="657" height="726" alt="image" src="https://github.com/user-attachments/assets/9b2b53d8-8762-4291-8a82-5a3f92c30967" />


**Penjelasan:** Coverage keseluruhan 35.64% Statements, 16.77% Branches, 12.3% Functions, 36% Lines. Model & routes coverage 100% (menggunakan integration test). Controller coverage rendah karena unit test hanya memverifikasi export fungsi tanpa menjalankan logic internal. Service AI coverage rendah karena memerlukan mocking API eksternal.
