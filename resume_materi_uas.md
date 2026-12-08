# Resume Materi UAS Teori PBO (100% Sesuai Kisi-Kisi Resmi)

> **Cakupan:** Disusun 1-per-1 mengikuti **10 poin Kisi-Kisi UAS** dari dosen, bersumber dari modul `T1`–`T10` (PENS) dan pola soal `soal_dan_jawaban_post_test_pbo.md`.

---

## 1. OOP Fundamental (Class, Object, Attribute, Method)
- **OOP (*Object-Oriented Programming*):** Paradigma yang menggabungkan data (**attribute/state**) dan perilaku (**method/behavior**) dalam satu kesatuan **objek**.
- **4 Pilar Utama OOP:**
  1. **Encapsulation:** Melindungi atribut class agar tidak diakses langsung dari luar class (`private` + `public` getter/setter).
  2. **Abstraction:** Menyembunyikan detail implementasi dan hanya menampilkan antarmuka penting (`abstract class` & `interface`).
  3. **Inheritance:** Pewarisan sifat dari superclass ke subclass (`extends`, hubungan **is-a**).
  4. **Polymorphism:** Method yang sama berperilaku berbeda pada class berbeda (**Overload** & **Override**).
- **Class vs Object:**
  - **Class:** *Blueprint* / *template* umum yang mendefinisikan atribut dan method.
  - **Object (Instance):** Wujud nyata hasil **instansiasi** class menggunakan operator **`new`**.
  - Sintaks benar: `NamaClass namaObjek = new NamaClass();` (contoh: `Buah apel = new Buah();`).
  - Akses anggota objek: notasi titik (`.`), misal `apel.warna` atau `apel.info()`.
- **Reference Aliasing:** Jika `Tanggal d2 = d1;`, keduanya menunjuk ke **alamat memori objek yang sama** (perubahan pada `d2` ikut mengubah `d1`).
- **Function vs Procedure:** Dibedakan oleh **Return Value** (Function mengembalikan nilai non-`void`; Procedure bertipe `void`).
- **Urutan Top-Level File `.java`:** `package` → `import` → `class`.
- **Java Naming Convention & Letter Case:**
  - **Class / Interface:** *Pascal Case* (`LoginForm`, `IDataManager`)
  - **Method / Variable:** *Camel Case* (`getName()`, `hitungLuas()`, `nilaiAkhir`)
  - **Constant (`static final`):** *All Caps* (`MAX_VALUE`, `DB_NAME`)
  - **Lainnya:** *Snake/Pothole Case* (`nama_lengkap`), *Train Case* (`nama-lengkap`), *Studly Caps* (`HoTMaiL`).

---

## 2. Encapsulation (Access Modifier, Getter, Setter)
- **Tujuan Enkapsulasi:** Menjaga keamanan & integritas data dengan menyembunyikan atribut (`private`) dan menyediakan akses baca/tulis terkontrol melalui method **`public` getter (`getX()`) dan setter (`setX(...)`)**.
- **Matriks 4 Access Modifiers di Java:**

| Access Modifier | Simbol UML | Class Sama | Package Sama | Subclass (Package Beda) | Class Lain (Package Beda) |
|---|:---:|:---:|:---:|:---:|:---:|
| **`public`** | `+` | ✅ | ✅ | ✅ | ✅ |
| **`protected`** | `#` | ✅ | ✅ | ✅ | ❌ |
| **`default`** *(tanpa keyword)* | `~` | ✅ | ✅ | ❌ | ❌ |
| **`private`** | `-` | ✅ | ❌ | ❌ | ❌ |

- **Jebakan Klasik Ujian:**
  - Deklarasi tanpa modifier (misal `int umur;`) otomatis bermode **`default`** (*package-private*).
  - `default` **BUKAN keyword** access modifier (`default int x;` → *compile error*).
  - Maksimal **1 access modifier** per member (`public protected int x;` → *compile error*).
  - Member `private` **tidak dapat diakses langsung oleh subclass** maupun class lain.
  - Member `default` **tidak dapat diakses oleh subclass di package berbeda**.

---

## 3. Constructor, `this`, dan `super`
- **Ciri-Ciri Constructor (Sering jadi soal "kecuali"):**
  1. Nama **sama persis** dengan nama class.
  2. **Tidak memiliki return type**, termasuk **`void` pun dilarang**.
  3. Tidak dapat dipanggil langsung seperti method biasa; otomatis dipanggil pertama kali saat instansiasi dengan operator **`new`**.
  4. **Boleh memiliki parameter** `0..n` (*constructor overloading*).
- **Default Constructor:**
  - Dibuat otomatis oleh kompiler (*no-arg*, berisi `super()`) **hanya jika** class tidak mendefinisikan constructor apa pun.
  - **Aturan Kritis:** Begitu satu constructor eksplisit ditulis (misal `Mahasiswa(String nama)`), **default constructor otomatis hilang** (`new Mahasiswa()` → *compile error*).
- **Keyword `this`:**
  - Merujuk pada **objek saat ini** (*current instance*).
  - `this.atribut`: membedakan atribut class dengan parameter lokal yang namanya sama.
  - `this(...)`: memanggil constructor lain (*overloaded constructor*) dalam class yang sama (**wajib di baris pertama constructor**).
- **Keyword `super`:**
  - Merujuk pada **parent class (superclass)**.
  - `super.atribut`: mengakses atribut milik parent (saat nama atribut sama / *variable hiding*).
  - `super.method()`: memanggil method milik parent (saat sudah di-*override*).
  - `super(...)`: memanggil constructor parent (**wajib di baris pertama constructor subclass**).
  - **Catatan:** `this(...)` dan `super(...)` **tidak boleh** dipakai bersamaan dalam satu constructor (karena keduanya wajib di baris pertama).
- **Konsekuensi Constructor Tidak Diwariskan:**
  - Constructor parent selalu dieksekusi **lebih dulu** sebelum isi constructor subclass selesai.
  - Jika parent hanya punya constructor berparameter (tanpa no-arg constructor) dan subclass tidak memanggil `super(arg)` secara eksplisit, kompiler menyisipkan `super()` → **Compile Error**.

---

## 4. Inheritance (Superclass, Subclass, Pewarisan)
- **Definisi:** Mekanisme perluasan (*extension*) sebuah **superclass / parent / base class** menjadi **subclass / child class** menggunakan keyword **`extends`**.
- **Kata Penghubung:** **`is-a`** (Contoh: `Manajer` *is a* `Pegawai`).
- **Root Class Java:** Setiap class tanpa `extends` eksplisit secara otomatis mewarisi **`java.lang.Object`**.
- **Jenis Pewarisan Class di Java:**
  - **Single Inheritance:** 1 subclass hanya punya 1 parent class langsung. *(Java tidak mendukung multiple inheritance antar class untuk mencegah konflik method).*
  - **Multilevel Inheritance:** Subclass dapat diturunkan lagi menjadi subclass berikutnya (`A` ← `B` ← `C`).
- **Yang Diwariskan vs Tidak Diwariskan:**
  - **Diwariskan:** Atribut & method `public`, `protected`, serta `default` (dalam package sama).
  - **TIDAK Diwariskan:** Member `private`, member `default` lintas package, dan **Constructor**.

---

## 5. Method Overloading dan Overriding

| Aspek | Method Overriding (*Runtime Polymorphism*) | Method Overloading (*Compile-Time Polymorphism*) |
|---|---|---|
| **Syarat Relasi** | Wajib ada **Inheritance** (parent & subclass) | Di **satu class yang sama** atau antar parent–subclass |
| **Nama Method** | **Harus sama** | **Harus sama** |
| **Daftar Parameter** | **Harus sama persis** (jumlah, tipe, urutan) | **Harus berbeda** (jumlah, tipe data, **atau** urutan tipe) |
| **Return Type** | **Harus sama** (atau *covariant subtype*) | **Bebas** (sama/beda), tapi beda return type saja **BUKAN** overloading |
| **Access Modifier** | **Sama atau lebih luas** (`protected` → `public` OK; `public` → `private` **ERROR**) | Bebas |
| **Checked Exception** | Tidak boleh lebih luas / menambah checked exception baru | Bebas |

- **Method Signature = Nama method + Daftar tipe parameter** (Return type dan nama variabel parameter **tidak** masuk signature).
  - `void f(int x)` vs `void f(int y)` → **Sama (Compile Error)**.
  - `void f(int x, String s)` vs `void f(String s, int x)` → **Beda (Valid Overloading)**.
- **Istilah:** Method di parent = *overridden method*; method di subclass = *overriding method*.

---

## 6. Polymorphism (Konsep & Implementasi)
- **Definisi:** Kemampuan method yang sama berperilaku berbeda pada class berbeda, atau kemampuan variabel bertipe parent menampung objek subclass (`Employee emp = new Manager();`).
- **2 Jenis Polymorphism:** **Overload** (*static/compile-time*) dan **Override** (*dynamic/runtime*).
- **Virtual Method Invocation (VMI) / Dynamic Dispatch:**
  - Syarat: **Polymorphism + Overriding**.
  - Saat `Employee emp = new Manager(); emp.info();`, **compile-time type** adalah `Employee`, tetapi **runtime type** adalah `Manager`, sehingga `info()` milik **`Manager`** yang dijalankan.
  - **Batasan Compile-Time:** `emp` hanya bisa memanggil atribut/method non-private yang dideklarasikan di `Employee`. Memanggil method khusus `Manager` tanpa downcasting → **Compile Error**.
- **Polymorphic Arguments:** Parameter method bertipe superclass (misal `void hitungGaji(Pegawai p)`) dapat menerima semua subclass (`Manajer`, `Engineer`) sehingga kode lebih efisien.
- **Operator `instanceof` & Object Casting:**
  - **Upcasting (Subclass → Superclass / Class → Interface):** Otomatis (implisit) & selalu aman.
  - **Downcasting (Superclass → Subclass / Interface → Class):** Wajib eksplisit `(SubClass) obj`. Gunakan `instanceof` sebelum downcasting untuk mencegah **`ClassCastException`** saat runtime.

---

## 7. Abstract Class dan Abstract Method
- **Abstract Class:** Class yang dideklarasikan dengan keyword `abstract` (biasanya memiliki minimal satu abstract method). **TIDAK BISA diinstansiasi** dengan `new` (`new Vehicle()` → **Compile Error**).
- **Abstract Method:** Method tanpa body (`public abstract double hitungLuas();`). Implementasi body wajib dilakukan di subclass konkret (*concrete class*).
- **Aturan Penting:**
  - Jika subclass **tidak mengimplementasikan semua** abstract method parent-nya, maka subclass tersebut **wajib dideklarasikan `abstract`**.
  - Abstract class **BOLEH memiliki**: atribut biasa, **constructor** (untuk inisialisasi atribut lewat `super()` dari subclass), dan **method konkret** (dengan body).
  - **Template Method:** Method konkret (non-abstract) di dalam abstract class yang memanggil abstract method milik class tersebut.

---

## 8. Interface & Perbedaannya dengan Abstract Class
- **Interface:** Kontrak perilaku yang diimplementasikan class menggunakan keyword **`implements`**. Tidak bisa diinstansiasi (`new`).
- **Aturan Otomatis Interface:**
  - Semua method secara default otomatis **`public abstract`** (tanpa body). *(Saat diimplementasikan di class, wajib tetap `public` — tidak boleh menyempit jadi `default`/`private`!)*
  - Semua variabel secara otomatis **`public static final`** (konstanta, wajib langsung diinisialisasi).
- **Pewarisan & Urutan Keyword:**
  - Satu class boleh `implements` **banyak interface** (`class A implements I1, I2`).
  - Satu interface boleh `extends` **banyak interface** (`interface I3 extends I1, I2`).
  - Jika digabung, **`extends` wajib ditulis sebelum `implements`**: `class Pesawat extends Kendaraan implements Terbang, Navigasi`.

| Perbedaan Utama | Abstract Class | Interface |
|---|---|---|
| **Keyword di Class** | `extends` (hanya 1 class) | `implements` (boleh banyak interface) |
| **Method** | Boleh **abstract & konkret** (dengan body) | Secara default semua **public abstract** |
| **Atribut** | Bebas (`private`, `protected`, non-final, dll.) | Otomatis **`public static final`** (konstanta) |
| **Constructor** | **Punya** (dipanggil via `super()`) | **Tidak punya** |
| **Kapan Dipakai** | Hubungan *is-a* erat yang berbagi state & implementasi dasar | Kontrak kemampuan lintas hierarki (*can-do*, misal `Flyer`, `Comparable`) |

---

## 9. Class Diagram (Struktur, Notasi, Visibility & Konversi ↔ Java)
- **3 Kompartemen Kotak Class:**
  1. **Baris 1 (Nama):** Nama Class (cetak *miring/italic* = `abstract class`; `<<Interface>>` di atas nama = `interface`).
  2. **Baris 2 (Atribut):** `[visibility] namaAtribut: TipeData` (contoh: `- saldo: double`).
  3. **Baris 3 (Method):** `[visibility] namaMethod(param: Tipe): ReturnType` (contoh: `+ withdraw(jumlah: double): boolean`).
- **Notasi Khusus UML ↔ Java:**

| Notasi UML | Makna di Source Code Java | Contoh UML → Java |
|---|---|---|
| `+` / `-` / `#` / `~` | `public` / `private` / `protected` / `default` | `- nama: String` → `private String nama;` |
| *Cetak Miring (Italic)* | `abstract` (class atau method) | *`+ hitung(): double`* → `public abstract double hitung();` |
| <u>Garis Bawah (Underline)</u> | `static` (atribut atau method) | <u>`+ count: int`</u> → `public static int count;` |
| `HURUF_KAPITAL` + <u>underline</u> | `static final` (konstanta) | <u>`+ DB_NAME: String`</u> → `public static final String DB_NAME = ...;` |
| Nama method = Nama class (tanpa return type) | **Constructor** | `+ User(name: String)` → `public User(String name) { ... }` |
| `<<Interface>>` | `public interface Nama { ... }` | Method otomatis `public abstract`, atribut `public static final` |

---

## 10. Class Relationship & Multiplicity

### 10.1 Enam (6) Relasi Resmi UML Class Diagram & Pemetaan Kode Java
*(Hanya 6 ini yang resmi — istilah seperti Interfensi, Reduksi, Transisi, Spesifikasi adalah pengecoh!)*

| Relasi | Simbol Panah UML | Makna | Ciri Khas di Kode Java (Modul PENS) |
|---|---|---|---|
| **1. Association** | Garis lurus solid (`───>` / `───`) | *knows-a* | Class B menjadi **atribut global** di A, tetapi A **TIDAK melakukan `new B()`** (di-*inject* dari luar lewat setter/parameter). |
| **2. Dependency** | Garis putus-putus + panah terbuka (`- - >`) | *uses-a / depends-on* (sementara) | Class B hanya jadi **parameter atau variabel lokal method** di A, **TIDAK ada `new B()`** di A. |
| **3. Aggregation** | Garis solid + **wajik kosong/putih** di pemilik (`◇───`) | ***has-a*** (lemah; bagian bisa hidup terpisah) | **V1:** B atribut global di A, diinstansiasi (`new B()`) di dalam **method biasa** (bukan constructor). **V2:** `new B()` di variabel lokal method. |
| **4. Composition** | Garis solid + **wajik penuh/hitam** di pemilik (`◆───`) | *owns-a / part-of* (kuat; lifecycle terikat penuh) | B adalah **atribut global** di A **DAN langsung `new B()`** di deklarasi atribut atau di dalam **Constructor** A. (Contoh: `FrameRegister` ◆── `Button`, `TextField`). |
| **5. Generalization / Inheritance** | Garis solid + panah segitiga putih (`───▷`) | ***is-a*** (pewarisan) | `class Child extends Parent` |
| **6. Realization** | Garis putus-putus + panah segitiga putih (`- - ▷`) | *implements* | `class Impl implements MyInterface` |

### 10.2 Multiplicity (Kardinalitas) & Representasinya di Kode Java
**Multiplicity** menunjukkan **berapa banyak instance (objek)** dari satu class yang dapat terhubung ke **satu objek** class lain pada sebuah relasi (*Association / Aggregation / Composition*).

| Notasi Multiplicity | Arti | Representasi Umum di Kode Java |
|---|---|---|
| **`1`** (atau `1..1`) | **Tepat satu** (wajib ada 1) | Atribut objek tunggal (diinisialisasi, tidak null): `private KepalaSekolah kepsek;` |
| **`0..1`** | **Nol atau satu** (opsional, maksimal 1) | Atribut objek tunggal (boleh `null`): `private KartuMember kartu;` |
| **`0..*`** atau **`*`** | **Nol atau banyak** (tidak terbatas, boleh kosong) | Koleksi / Array: `private List<Mahasiswa> daftarMhs;` atau `Mahasiswa[] daftarMhs;` |
| **`1..*`** | **Minimal satu sampai banyak** (wajib ≥ 1) | Koleksi / Array yang wajib terisi min. 1 elemen: `private List<ItemPesanan> items;` |
| **`m..n`** (mis. `1..5`, `2..4`) | **Minimal `m`, maksimal `n`** | Koleksi / Array dengan validasi batas jumlah (misal `max = 5` atau `new Roda[4]`) |

- **Cara Membaca Multiplicity (Jangan Terbalik!):**
  - `Dosen [1] ────── [0..*] Mahasiswa`
  - Baca dari kiri ke kanan: **1 objek `Dosen`** dapat membimbing **0 atau banyak (`0..*`) objek `Mahasiswa`**.
  - Baca dari kanan ke kiri: **1 objek `Mahasiswa`** dibimbing oleh **tepat 1 (`1`) objek `Dosen`**.
  - Di kode Java: `class Dosen` punya `List<Mahasiswa>`, sedangkan `class Mahasiswa` punya atribut tunggal `Dosen dosenWali;`.

### 10.3 Bonus Metrik Coupling (Sering Keluar di Post-Test)
- **Fan-Out:** Jumlah class/interface lain yang dirujuk **keluar** oleh suatu class (panah keluar).
- **Fan-In:** Jumlah class lain yang bergantung **masuk** ke suatu class (panah masuk).
