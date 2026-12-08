# PBOQuiz

Aplikasi kuis interaktif bergaya Quizizz untuk persiapan **UAS Teori Pemrograman Berorientasi Objek (Java & UML Class Diagram)**.

## Fitur Utama
- **50 Soal Terkurasi (`questions.json`)** mencakup 11 topik: Dasar OOP & Constructor, Enkapsulasi & Access Modifier, Inheritance & `super`, Overriding & Overloading, Polymorphism & Casting, Abstract Class/Interface/Inner Class, UML Class Diagram & Coupling (Fan-In/Fan-Out), hingga Java Pelengkap (Operator, Flow Control, String/Buffer/Builder, Exception Handling, Collections API).
- **Variasi Soal:** Pilihan Ganda (*Single Choice*), Pilihan Jamak (*Checkbox*), analisis potongan kode Java dengan *syntax highlighting*, serta studi kasus relasi UML.
- **2 Mode Belajar:**
  - **Mode Latihan:** Pembahasan langsung tampil tiap selesai menjawab, skor + bonus kecepatan + streak (`🔥`), efek suara, dan jeda timer.
  - **Simulasi UAS:** Skor dan pembahasan ditampilkan di akhir sesi layaknya ujian sebenarnya.
- **Analitik & Review:** Grade (`A`–`D`), akurasi per topik (diurutkan dari bab terlemah), tombol **Latih Topik**, filter review (*Salah / Semua / Benar*), **Cheat Sheet Cepat**, serta penyimpanan riwayat soal salah (`localStorage`).

## Deploy ke GitHub Pages
1. Buka tab **Settings → Pages** pada repositori ini.
2. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**.
3. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
4. Aplikasi akan live di `https://extraa18.github.io/PBOQuiz/`.
